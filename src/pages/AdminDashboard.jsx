import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Check, AlertCircle } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyStatus, setReplyStatus] = useState('');
  const [smtpTestEmail, setSmtpTestEmail] = useState('');
  const [smtpTestStatus, setSmtpTestStatus] = useState('');
  const [brandColor, setBrandColor] = useState('#c4a162');
  const [emailBgColor, setEmailBgColor] = useState('#FDFBF7');
  const [emailInnerBgColor, setEmailInnerBgColor] = useState('#ffffff');
  const navigate = useNavigate();

  const templates = {
    quote: "Hello,\n\nThank you for reaching out! We have reviewed your custom request and would love to build this for you. The total quote is [AMOUNT].\n\nPlease let us know if you'd like to proceed.",
    needInfo: "Hello,\n\nThank you for your order! We need a little more information about the color palette you requested before we can start building.\n\nPlease reply with some reference photos.",
    orderReceived: "Hello,\n\nWe have received your order and are starting to craft it! We will notify you once it's ready to ship."
  };

  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchInquiries();
  }, [navigate]);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admin/inquiries');
      if (res.ok) {
        const data = await res.json();
        setInquiries(data.inquiries.reverse()); // Show newest first
      }
    } catch (err) {
      console.error("Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateClick = (templateType) => {
    let text = templates[templateType];
    
    // Auto-fill AMOUNT if possible
    if (replyingTo.type === 'Cart Checkout' && replyingTo.details?.total) {
      text = text.replace('[AMOUNT]', '$' + replyingTo.details.total);
    }
    // If it's a custom order, we leave [AMOUNT] for the admin to manually edit in the textbox,
    // but let's pre-fill with budget if it exists to be helpful.
    else if (replyingTo.type === 'Custom Order' && replyingTo.details?.budget) {
      text = text.replace('[AMOUNT]', replyingTo.details.budget);
    }

    setReplyText(text);
  };

  const handleReply = async (inquiryId, toEmail) => {
    setReplyStatus('sending...');
    try {
      const res = await fetch('http://localhost:5000/api/admin/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          inquiryId, 
          toEmail, 
          subject: "Update from Creative Confection", 
          text: replyText, 
          brandColor, 
          emailBgColor, 
          emailInnerBgColor 
        })
      });
      if (res.ok) {
        setReplyStatus('success');
        setReplyingTo(null);
        setReplyText('');
        fetchInquiries();
      } else {
        setReplyStatus('error');
      }
    } catch (err) {
      setReplyStatus('error');
    }
  };

  const handleStatusUpdate = async (id, paymentStatus, paymentMethod, orderStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/inquiries/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus, paymentMethod, orderStatus })
      });
      if (res.ok) {
        fetchInquiries(); // Refresh the list
      }
    } catch (err) {
      console.error("Failed to update status");
    }
  };

  const handleSmtpTest = async () => {
    if (!smtpTestEmail) return;
    setSmtpTestStatus('sending...');
    try {
      const res = await fetch('http://localhost:5000/api/admin/test-smtp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testEmail: smtpTestEmail, brandColor, emailBgColor, emailInnerBgColor })
      });
      const data = await res.json();
      if (res.ok) {
        setSmtpTestStatus('success: ' + data.message);
      } else {
        setSmtpTestStatus('error: ' + data.error);
      }
    } catch (err) {
      setSmtpTestStatus('error: Connection failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  };

  if (loading) return <div className="section-padding text-center">Loading...</div>;

  // Calculate analytics
  const totalPaid = inquiries.filter(i => i.paymentStatus === 'Paid').length;
  const totalUnpaid = inquiries.filter(i => !i.paymentStatus || i.paymentStatus === 'Unpaid').length;
  const paidInCash = inquiries.filter(i => i.paymentStatus === 'Paid' && i.paymentMethod === 'Cash').length;
  const paidOnline = inquiries.filter(i => i.paymentStatus === 'Paid' && i.paymentMethod === 'Online').length;
  
  const totalEarnings = inquiries
    .filter(i => i.paymentStatus === 'Paid' && i.type === 'Cart Checkout' && i.details?.total)
    .reduce((sum, i) => sum + Number(i.details.total), 0);

  const notStarted = inquiries.filter(i => !i.orderStatus || i.orderStatus === 'Not Started').length;
  const inProgress = inquiries.filter(i => i.orderStatus === 'In Progress').length;
  const ready = inquiries.filter(i => i.orderStatus === 'Ready').length;
  const supplied = inquiries.filter(i => i.orderStatus === 'Supplied').length;

  return (
    <div className="admin-dashboard section-padding">
      <div className="container">
        <div className="admin-header">
          <h2>Admin Dashboard</h2>
          <button className="btn-secondary" onClick={handleLogout}>Logout</button>
        </div>

        <div className="analytics-panel">
          <div className="metric-card">
            <h4>Total Earnings</h4>
            <span className="metric-value text-green">${totalEarnings}</span>
          </div>
          <div className="metric-card">
            <h4>Total Paid</h4>
            <span className="metric-value">{totalPaid}</span>
          </div>
          <div className="metric-card">
            <h4>Total Unpaid</h4>
            <span className="metric-value text-gray">{totalUnpaid}</span>
          </div>
          <div className="metric-card">
            <h4>Paid in Cash</h4>
            <span className="metric-value">{paidInCash}</span>
          </div>
          <div className="metric-card">
            <h4>Paid Online</h4>
            <span className="metric-value">{paidOnline}</span>
          </div>
          <div className="metric-card">
            <h4>Not Started</h4>
            <span className="metric-value text-red">{notStarted}</span>
          </div>
          <div className="metric-card">
            <h4>In Progress</h4>
            <span className="metric-value text-blue">{inProgress}</span>
          </div>
          <div className="metric-card">
            <h4>Supplied</h4>
            <span className="metric-value text-green">{supplied}</span>
          </div>
        </div>

        <div className="email-design-panel" style={{ background: 'var(--color-surface)', padding: '24px', marginBottom: '24px', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
          <h3 style={{fontFamily: 'var(--font-serif)', marginBottom: '16px'}}>Email Design Settings & Preview</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <label style={{marginBottom: '8px', display: 'block'}}>Brand Accent Color</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <input 
                  type="color" 
                  value={brandColor} 
                  onChange={(e) => setBrandColor(e.target.value)}
                  style={{ width: '40px', height: '40px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                />
                <span>{brandColor}</span>
              </div>
              
              <label style={{marginBottom: '8px', display: 'block'}}>Outer Background Color</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <input 
                  type="color" 
                  value={emailBgColor} 
                  onChange={(e) => setEmailBgColor(e.target.value)}
                  style={{ width: '40px', height: '40px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                />
                <span>{emailBgColor}</span>
              </div>
              
              <label style={{marginBottom: '8px', display: 'block'}}>Inner Box Color</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <input 
                  type="color" 
                  value={emailInnerBgColor} 
                  onChange={(e) => setEmailInnerBgColor(e.target.value)}
                  style={{ width: '40px', height: '40px', padding: '0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                />
                <span>{emailInnerBgColor}</span>
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => { setBrandColor('#c4a162'); setEmailBgColor('#FDFBF7'); setEmailInnerBgColor('#ffffff'); }}
                style={{ marginBottom: '24px', padding: '6px 12px', fontSize: '13px' }}
              >
                Reset to Default
              </button>
              
              <div className="smtp-test-panel" style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
                <h4 style={{marginBottom: '12px'}}>Test SMTP & Design</h4>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <input 
                    type="email" 
                    placeholder="Enter email to receive test" 
                    value={smtpTestEmail}
                    onChange={(e) => setSmtpTestEmail(e.target.value)}
                    style={{padding: '8px', border: '1px solid #ccc', flex: 1}}
                  />
                  <button className="btn-primary" onClick={handleSmtpTest} disabled={smtpTestStatus === 'sending...'}>
                    {smtpTestStatus === 'sending...' ? 'Testing...' : 'Send Test'}
                  </button>
                </div>
                {smtpTestStatus && (
                  <p style={{marginTop: '12px', fontSize: '13px', color: smtpTestStatus.startsWith('error') ? 'red' : 'green'}}>
                    {smtpTestStatus}
                  </p>
                )}
              </div>
            </div>

            <div style={{ border: '1px solid #eaeaea', padding: '20px', background: emailBgColor, borderRadius: '4px' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '24px', margin: '0', fontFamily: 'Georgia, serif', fontWeight: 'normal', color: '#2D2C2A' }}>Creative Confection</h1>
                <p style={{ color: brandColor, fontFamily: 'Arial, sans-serif', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '11px', marginTop: '4px' }}>by Deepa</p>
              </div>
              <div style={{ background: emailInnerBgColor, padding: '20px', fontSize: '14px', lineHeight: '1.6', color: '#2D2C2A', border: '1px solid #eaeaea' }}>
                <p>Hello there,</p>
                <p>This is a live preview of how your emails will look. When you reply to customers, the message will appear in this inner box.</p>
                <br/>
                <p>Best regards,</p>
                <p>Deepa</p>
              </div>
              <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '11px', color: '#888' }}>
                <p>This email was sent by Creative Confection by Deepa.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="inquiries-list">
          {inquiries.length === 0 ? (
            <p>No recent inquiries or orders.</p>
          ) : (
            inquiries.map(inq => (
              <div key={inq.id} className={`inquiry-card ${inq.status === 'Replied' ? 'replied' : ''}`}>
                <div className="inq-header">
                  <div>
                    <h3>{inq.name}</h3>
                    <span>{inq.email}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="status-badge" style={{ backgroundColor: '#e3f2fd', color: '#1565c0' }}>
                      {inq.orderStatus || 'Not Started'}
                    </span>
                    <span className={`status-badge ${(inq.paymentStatus || 'Unpaid').toLowerCase()}`}>
                      {inq.paymentStatus || 'Unpaid'}
                    </span>
                    <span className={`status-badge ${(inq.status || 'New').toLowerCase()}`}>{inq.status || 'New'}</span>
                  </div>
                </div>
                
                <div className="inq-body">
                  <p><strong>Type:</strong> {inq.type}</p>
                  <p><strong>Date:</strong> {inq.date ? new Date(inq.date).toLocaleString() : 'N/A'}</p>
                  
                  <div className="payment-status-panel" style={{ marginTop: '16px', marginBottom: '16px', padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <p style={{marginBottom: '8px', fontWeight: 'bold'}}>Manage Status</p>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <select 
                        value={inq.paymentStatus || 'Unpaid'} 
                        onChange={(e) => handleStatusUpdate(inq.id, e.target.value, inq.paymentMethod || 'Manual', inq.orderStatus || 'Not Started')}
                        style={{ padding: '6px' }}
                      >
                        <option value="Unpaid">Unpaid</option>
                        <option value="Paid">Paid</option>
                        <option value="Refunded">Refunded</option>
                      </select>
                      
                      <select 
                        value={inq.paymentMethod || 'Manual'} 
                        onChange={(e) => handleStatusUpdate(inq.id, inq.paymentStatus || 'Unpaid', e.target.value, inq.orderStatus || 'Not Started')}
                        style={{ padding: '6px' }}
                      >
                        <option value="Manual">Manual</option>
                        <option value="Cash">Cash</option>
                        <option value="Online">Online</option>
                        <option value="Transfer">Transfer</option>
                      </select>

                      <select 
                        value={inq.orderStatus || 'Not Started'} 
                        onChange={(e) => handleStatusUpdate(inq.id, inq.paymentStatus || 'Unpaid', inq.paymentMethod || 'Manual', e.target.value)}
                        style={{ padding: '6px', borderLeft: '2px solid #ccc', paddingLeft: '12px' }}
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Ready">Ready / Made</option>
                        <option value="Supplied">Supplied / Shipped</option>
                      </select>
                    </div>
                  </div>

                  {inq.type === 'Cart Checkout' ? (
                    <div className="order-details">
                      <p><strong>Total:</strong> ${inq.details?.total}</p>
                      <p><strong>Message:</strong> {inq.details?.message}</p>
                      <ul>
                        {inq.details?.items?.map((item, idx) => (
                          <li key={idx}>{item.quantity}x {item.name} (${item.price * item.quantity})</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="order-details">
                      <p><strong>Budget:</strong> {inq.details.budget}</p>
                      <p><strong>Phone:</strong> {inq.details.phone}</p>
                      <p><strong>Message:</strong> {inq.details.message}</p>
                    </div>
                  )}
                </div>

                <div className="inq-footer">
                  <button 
                    className="btn-primary" 
                    onClick={() => { setReplyingTo(inq); setReplyText(''); }}
                  >
                    <Mail size={16} style={{marginRight: 8}} /> Reply via Email
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {replyingTo && (
          <div className="reply-modal-overlay">
            <div className="reply-modal">
              <h3>Reply to {replyingTo.name}</h3>
              <p>Email: {replyingTo.email}</p>
              
              <div className="template-buttons">
                <button onClick={() => handleTemplateClick('quote')}>Quote Approved</button>
                <button onClick={() => handleTemplateClick('needInfo')}>Need Info</button>
                <button onClick={() => handleTemplateClick('orderReceived')}>Order Received</button>
              </div>

              <textarea 
                rows="8" 
                value={replyText} 
                onChange={e => setReplyText(e.target.value)}
                placeholder="Type your reply here..."
              ></textarea>
              
              <div className="reply-actions">
                <button className="btn-secondary" onClick={() => setReplyingTo(null)}>Cancel</button>
                <button className="btn-primary" onClick={() => handleReply(replyingTo.id, replyingTo.email)}>
                  {replyStatus === 'sending...' ? 'Sending...' : replyStatus === 'success' ? 'Sent!' : 'Send Email'}
                </button>
              </div>
              {replyStatus === 'error' && <p className="error-text">Failed to send. Did you set EMAIL_USER and EMAIL_APP_PASSWORD in backend/.env?</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
