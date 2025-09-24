"use client";
import React, { useState, useEffect } from "react";

export default function MembershipRequest({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone_number: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Prevent scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        if (value.trim().length > 50) return 'Name must be less than 50 characters';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Enter valid email address';
        return '';
      
      case 'phone_number':
        if (value.trim()) {
          // Remove all non-digit characters
          const digitsOnly = value.replace(/\D/g, '');
          
          // Check if it's exactly 10 digits
          if (digitsOnly.length !== 10) {
            return 'Enter 10 digit number';
          }
          
          // Check if it starts with a valid digit (1-9)
          if (!/^[1-9]/.test(digitsOnly)) {
            return 'Enter valid 10 digit number';
          }
        }
        return '';
      
      case 'message':
        if (value.trim() && value.trim().length > 500) {
          return 'Message must be less than 500 characters';
        }
        return '';
      
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Special handling for phone number
    if (name === 'phone_number') {
      // Remove all non-digit characters
      const digitsOnly = value.replace(/\D/g, '');
      
      // Limit to 10 digits maximum
      const limitedDigits = digitsOnly.slice(0, 10);
      
      setForm(prev => ({ ...prev, [name]: limitedDigits }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      phone_number: true,
      message: true
    });
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch(`/api/membership-subscription`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      
      if (res.ok) {
        setSuccess(true);
      } else {
        setErrors({ submit: 'Failed to submit request. Please try again.' });
      }
    } catch (error) {
      setErrors({ submit: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  const isFieldValid = (fieldName) => {
    return touched[fieldName] && errors[fieldName];
  };

  return (
    <div className="membership-modal-overlay" style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0, 0, 0, 0.8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      backdropFilter: "blur(8px)"
    }}>
      <div className="membership-modal" style={{
        background: "#fff",
        padding: window.innerWidth <= 768 ? "24px" : "40px",
        borderRadius: "16px",
        minWidth: window.innerWidth <= 768 ? "90vw" : "400px",
        maxWidth: window.innerWidth <= 768 ? "90vw" : "500px",
        width: "100%",
        position: "relative",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
        maxHeight: "90vh",
        overflowY: "auto",
        margin: window.innerWidth <= 768 ? "20px" : "0"
      }}>
        <button onClick={onClose} className="membership-modal-close" style={{
          position: "absolute",
          top: window.innerWidth <= 768 ? "12px" : "16px",
          right: window.innerWidth <= 768 ? "12px" : "16px",
          background: "none",
          border: "none",
          fontSize: window.innerWidth <= 768 ? "20px" : "24px",
          cursor: "pointer",
          color: "#666",
          width: window.innerWidth <= 768 ? "28px" : "32px",
          height: window.innerWidth <= 768 ? "28px" : "32px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1
        }}>✕</button>
        {success ? (
          <div className="membership-success">
            <div className="success-icon">✓</div>
            <h2>Thank you for subscribing!</h2>
            <p>We'll be in touch with you soon.</p>
            <button onClick={onClose} className="success-close-btn">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="membership-form" style={{
            width: "100%"
          }}>
            <h2 style={{
              margin: "0 0 8px 0",
              fontSize: window.innerWidth <= 768 ? "24px" : "28px",
              fontWeight: "600",
              color: "#1a1a1a",
              textAlign: "center"
            }}>Request Membership</h2>
            <p className="form-subtitle" style={{
              textAlign: "center",
              color: "#666",
              marginBottom: window.innerWidth <= 768 ? "24px" : "32px",
              fontSize: window.innerWidth <= 768 ? "14px" : "16px"
            }}>Join our exclusive circle of members</p>
            
            {/* Submit Error */}
            {errors.submit && (
              <div style={{
                background: "#fee",
                color: "#c33",
                padding: "12px",
                borderRadius: "6px",
                marginBottom: "20px",
                fontSize: "14px",
                border: "1px solid #fcc"
              }}>
                {errors.submit}
              </div>
            )}
            
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <input 
                name="name" 
                placeholder="Full Name *" 
                value={form.name} 
                onChange={handleChange}
                onBlur={handleBlur}
                required 
                className="form-input"
                style={{
                  width: "100%",
                  padding: window.innerWidth <= 768 ? "14px" : "16px",
                  border: isFieldValid('name') ? "2px solid #dc3545" : "2px solid #e5e5e5",
                  borderRadius: "8px",
                  fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s ease"
                }}
              />
              {isFieldValid('name') && (
                <div style={{
                  color: "#dc3545",
                  fontSize: "12px",
                  marginTop: "4px",
                  marginLeft: "4px"
                }}>
                  {errors.name}
                </div>
              )}
            </div>
            
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <input 
                name="email" 
                placeholder="Email Address *" 
                value={form.email} 
                onChange={handleChange}
                onBlur={handleBlur}
                required 
                type="email" 
                className="form-input"
                style={{
                  width: "100%",
                  padding: window.innerWidth <= 768 ? "14px" : "16px",
                  border: isFieldValid('email') ? "2px solid #dc3545" : "2px solid #e5e5e5",
                  borderRadius: "8px",
                  fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s ease"
                }}
              />
              {isFieldValid('email') && (
                <div style={{
                  color: "#dc3545",
                  fontSize: "12px",
                  marginTop: "4px",
                  marginLeft: "4px"
                }}>
                  {errors.email}
                </div>
              )}
            </div>
            
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <input 
                name="phone_number" 
                placeholder="Phone Number - 10 digits (optional)" 
                value={form.phone_number} 
                onChange={handleChange}
                onBlur={handleBlur}
                onKeyPress={(e) => {
                  // Allow only numbers
                  if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="form-input"
                style={{
                  width: "100%",
                  padding: window.innerWidth <= 768 ? "14px" : "16px",
                  border: isFieldValid('phone_number') ? "2px solid #dc3545" : "2px solid #e5e5e5",
                  borderRadius: "8px",
                  fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s ease"
                }}
              />
              {isFieldValid('phone_number') && (
                <div style={{
                  color: "#dc3545",
                  fontSize: "12px",
                  marginTop: "4px",
                  marginLeft: "4px"
                }}>
                  {errors.phone_number}
                </div>
              )}
            </div>
            
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <textarea 
                name="message" 
                placeholder="Tell us about yourself and why you'd like to join... (optional)" 
                value={form.message} 
                onChange={handleChange}
                onBlur={handleBlur}
                className="form-textarea"
                rows="4"
                style={{
                  width: "100%",
                  padding: window.innerWidth <= 768 ? "14px" : "16px",
                  border: isFieldValid('message') ? "2px solid #dc3545" : "2px solid #e5e5e5",
                  borderRadius: "8px",
                  fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  resize: "vertical",
                  minHeight: "100px",
                  transition: "border-color 0.2s ease"
                }}
              />
              {isFieldValid('message') && (
                <div style={{
                  color: "#dc3545",
                  fontSize: "12px",
                  marginTop: "4px",
                  marginLeft: "4px"
                }}>
                  {errors.message}
                </div>
              )}
            </div>
            
            <button 
              type="submit" 
              disabled={loading} 
              className="form-submit-btn"
              style={{
                width: "100%",
                padding: window.innerWidth <= 768 ? "14px" : "16px",
                background: "#3A4F41",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: window.innerWidth <= 768 ? "14px" : "16px",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "8px",
                opacity: loading ? 0.7 : 1,
                transition: "all 0.2s ease"
              }}
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </form>
        )}

        <style jsx>{`
          .membership-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            backdrop-filter: blur(8px);
            animation: fadeIn 0.3s ease-out;
          }

          .membership-modal {
            background: #fff;
            padding: 40px;
            border-radius: 16px;
            min-width: 400px;
            max-width: 500px;
            width: 100%;
            position: relative;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
            animation: slideUp 0.3s ease-out;
            max-height: 90vh;
            overflow-y: auto;
            margin: auto;
          }

          .membership-modal-close {
            position: absolute;
            top: 16px;
            right: 16px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
          }

          .membership-modal-close:hover {
            background: #f5f5f5;
            color: #333;
          }

          .membership-form h2 {
            margin: 0 0 8px 0;
            font-size: 28px;
            font-weight: 600;
            color: #1a1a1a;
            text-align: center;
          }

          .form-subtitle {
            text-align: center;
            color: #666;
            margin-bottom: 32px;
            font-size: 16px;
          }

          .form-group {
            margin-bottom: 20px;
          }

          .form-input, .form-textarea {
            width: 100%;
            padding: 16px;
            border: 2px solid #e5e5e5;
            border-radius: 8px;
            font-size: 16px;
            transition: all 0.2s ease;
            box-sizing: border-box;
            font-family: inherit;
          }

          .form-input:focus, .form-textarea:focus {
            outline: none;
            border-color: #3A4F41;
            box-shadow: 0 0 0 3px rgba(58, 79, 65, 0.1);
          }

          .form-textarea {
            resize: vertical;
            min-height: 100px;
          }

          .form-submit-btn {
            width: 100%;
            padding: 16px;
            background: #3A4F41;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            margin-top: 8px;
          }

          .form-submit-btn:hover:not(:disabled) {
            background: #2a3a2f;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(58, 79, 65, 0.3);
          }

          .form-submit-btn:disabled {
            background: #ccc;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
          }

          .membership-success {
            text-align: center;
            padding: 20px 0;
          }

          .success-icon {
            width: 60px;
            height: 60px;
            background: #4CAF50;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            margin: 0 auto 20px;
            animation: scaleIn 0.3s ease-out;
          }

          .membership-success h2 {
            color: #1a1a1a;
            margin-bottom: 12px;
            font-size: 24px;
          }

          .membership-success p {
            color: #666;
            margin-bottom: 24px;
          }

          .success-close-btn {
            padding: 12px 24px;
            background: #3A4F41;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.2s ease;
          }

          .success-close-btn:hover {
            background: #2a3a2f;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideUp {
            from { 
              opacity: 0;
              transform: translateY(30px);
            }
            to { 
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes scaleIn {
            from { 
              transform: scale(0);
            }
            to { 
              transform: scale(1);
            }
          }

          @media (max-width: 768px) {
            .membership-modal {
              min-width: 90vw;
              margin: 20px;
              padding: 24px;
            }
          }
        `}</style>
      </div>
    </div>
  );
}