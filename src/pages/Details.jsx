import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import { useUserId } from '../hooks/useUserId';
import './Details.css';

export default function Details() {
  const navigate = useNavigate();
  const { userId } = useUserId();
  const { personalDetailsData, updatePersonalDetailsData } = useLoanApplication();

  const [formData, setFormData] = useState({
    firstName:   personalDetailsData?.firstName   || '',
    lastName:    personalDetailsData?.lastName    || '',
    email:       personalDetailsData?.email       || '',
    phoneNumber: personalDetailsData?.phoneNumber || ''
  });

  const [phoneError, setPhoneError] = useState('');

  const isValidPhoneNumber = (phone) => {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 9 && (digits.startsWith('2') || digits.startsWith('5'));
  };

  const normalizePhoneNumber = (phone) => phone.replace(/\D/g, '');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phoneNumber') {
      const digitsOnly    = value.replace(/\D/g, '');
      const limitedDigits = digitsOnly.slice(0, 9);
      setFormData(prev => ({ ...prev, [name]: limitedDigits }));
      if (phoneError) setPhoneError('');
      if (limitedDigits.length === 9 && !isValidPhoneNumber(limitedDigits)) {
        setPhoneError('Phone number must start with 2 or 5');
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!isValidPhoneNumber(formData.phoneNumber)) {
      setPhoneError('Please enter a valid 9-digit phone number starting with 2 or 5');
      return;
    }
    updatePersonalDetailsData({ ...formData, phoneNumber: normalizePhoneNumber(formData.phoneNumber) });
    navigate(`/${userId}/summary`);
  };

  const handlePrevious = () => {
    let dataToSave = { ...formData };
    if (formData.phoneNumber && isValidPhoneNumber(formData.phoneNumber)) {
      dataToSave.phoneNumber = normalizePhoneNumber(formData.phoneNumber);
    }
    updatePersonalDetailsData(dataToSave);
    navigate(-1);
  };

  const handleBack = () => navigate(`/${userId}`);

  return (
    <div className="app-container">
      <header className="header">
        <button className="back-btn" onClick={handleBack}>← Back</button>
        <div className="logo">
          <div className="logo-circle">
            <img src="/vite.svg" alt="Airteltigo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <span className="logo-airteltigo">Airteltigo</span>
        </div>
        <button className="menu-btn" aria-label="Menu">
          <div className="menu-line"></div>
          <div className="menu-line"></div>
          <div className="menu-line"></div>
        </button>
      </header>

      <main className="main-content">
        <div className="container">
          <h1 className="form-title">Loan Application</h1>
          <p className="form-subtitle">Step 2 of 3</p>
          <div className="progress-indicator">
            <div className="progress-dot active"></div>
            <div className="progress-dot active"></div>
            <div className="progress-dot"></div>
          </div>

          <form onSubmit={handleNext}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                  placeholder="Kwame" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                  placeholder="Mensah" className="form-input" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange}
                placeholder="kwame.mensah@example.com" className="form-input" required />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px',
                  backgroundColor: '#f5f5f5', border: '1px solid #ddd', borderRadius: '8px', fontWeight: '500' }}>
                  +233
                </div>
                <input type="tel" name="phoneNumber" value={formData.phoneNumber}
                  placeholder="2XXXXXXXX or 5XXXXXXXX" onChange={handleChange}
                  className="form-input"
                  style={{ flex: 1, borderColor: phoneError ? '#dc3545' : '#ddd' }}
                  maxLength="9" required />
              </div>
              {phoneError
                ? <small style={{ display: 'block', marginTop: '4px', color: '#dc3545', fontSize: '12px' }}>{phoneError}</small>
                : <small style={{ display: 'block', marginTop: '4px', color: '#666', fontSize: '12px' }}>Enter 9 digits starting with 2 or 5</small>
              }
            </div>

            <div className="button-container">
              <button type="button" className="previous-btn" onClick={handlePrevious}>PREVIOUS</button>
              <button type="submit" className="next-btn">NEXT STEP</button>
            </div>
          </form>
        </div>
      </main>

      <footer className="footer">© 2026 Airteltigo</footer>
    </div>
  );
}