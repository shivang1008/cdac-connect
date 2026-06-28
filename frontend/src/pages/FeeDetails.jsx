import React, { useState, useEffect } from 'react';
import { studentService } from '../services/studentService';
import { CreditCard, CheckCircle, AlertCircle, Clock, Download, Receipt, DollarSign, Calendar, TrendingUp, FileText } from 'lucide-react';
import './FeeDetails.css';

const FeeDetails = () => {
  const [feeDetails, setFeeDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchFeeDetails();
  }, []);

  const fetchFeeDetails = async () => {
    try {
      const data = await studentService.getFeeDetails();
      setFeeDetails(data);
    } catch (error) {
      console.error('Error fetching fee details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading fee details...</p>
      </div>
    );
  }

  const totalFee = feeDetails.reduce((sum, item) => sum + parseFloat(item.totalFee || 0), 0);
  const totalPaid = feeDetails.reduce((sum, item) => sum + parseFloat(item.paidAmount || 0), 0);
  const totalDue = feeDetails.reduce((sum, item) => sum + parseFloat(item.dueAmount || 0), 0);

  const getPaymentStatus = (status) => {
    return status?.toUpperCase() === 'PAID' ? 'paid' : 'pending';
  };

  const getStatusIcon = (status) => {
    return status?.toUpperCase() === 'PAID' ? <CheckCircle size={20} /> : <Clock size={20} />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredFees = filter === 'all' 
    ? feeDetails 
    : feeDetails.filter(fee => getPaymentStatus(fee.paymentStatus) === filter);

  const handleDownloadReceipt = (fee) => {
    alert(`Downloading receipt for ${fee.academicYear} - Semester ${fee.semester}`);
  };

  return (
    <div className="fee-details-container">
      <div className="fee-header">
        <div>
          <h1>💳 Fee Details</h1>
          <p>View your payment history and outstanding dues</p>
        </div>
        <button className="download-all-btn">
          <Download size={18} />
          Download All Receipts
        </button>
      </div>

      {/* Summary Cards */}
      <div className="fee-summary-grid">
        <div className="summary-card total">
          <div className="summary-icon">
            <DollarSign size={32} />
          </div>
          <div className="summary-content">
            <p className="summary-label">Total Fee</p>
            <h2 className="summary-value">{formatCurrency(totalFee)}</h2>
            <p className="summary-detail">Overall tuition</p>
          </div>
          <div className="summary-decoration"></div>
        </div>

        <div className="summary-card paid">
          <div className="summary-icon">
            <CheckCircle size={32} />
          </div>
          <div className="summary-content">
            <p className="summary-label">Amount Paid</p>
            <h2 className="summary-value">{formatCurrency(totalPaid)}</h2>
            <p className="summary-detail">
              {totalFee > 0 ? `${((totalPaid / totalFee) * 100).toFixed(1)}% completed` : 'N/A'}
            </p>
          </div>
          <div className="summary-decoration"></div>
        </div>

        <div className="summary-card due">
          <div className="summary-icon">
            <AlertCircle size={32} />
          </div>
          <div className="summary-content">
            <p className="summary-label">Outstanding Due</p>
            <h2 className="summary-value">{formatCurrency(totalDue)}</h2>
            <p className="summary-detail">
              {totalDue > 0 ? 'Payment required' : 'All clear!'}
            </p>
          </div>
          <div className="summary-decoration"></div>
        </div>

        <div className="summary-card records">
          <div className="summary-icon">
            <Receipt size={32} />
          </div>
          <div className="summary-content">
            <p className="summary-label">Total Records</p>
            <h2 className="summary-value">{feeDetails.length}</h2>
            <p className="summary-detail">Payment transactions</p>
          </div>
          <div className="summary-decoration"></div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <FileText size={16} />
            All Records ({feeDetails.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'paid' ? 'active' : ''}`}
            onClick={() => setFilter('paid')}
          >
            <CheckCircle size={16} />
            Paid ({feeDetails.filter(f => getPaymentStatus(f.paymentStatus) === 'paid').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            <Clock size={16} />
            Pending ({feeDetails.filter(f => getPaymentStatus(f.paymentStatus) === 'pending').length})
          </button>
        </div>
      </div>

      {/* Fee Records */}
      {filteredFees.length === 0 ? (
        <div className="empty-state">
          <Receipt size={64} />
          <h3>No Records Found</h3>
          <p>No fee records match the selected filter</p>
        </div>
      ) : (
        <div className="fee-cards-grid">
          {filteredFees.map((fee, index) => {
            const status = getPaymentStatus(fee.paymentStatus);
            const paymentPercentage = fee.totalFee > 0 ? (fee.paidAmount / fee.totalFee) * 100 : 0;
            
            return (
              <div key={fee.id || index} className={`fee-card ${status}`}>
                <div className="fee-card-header">
                  <div className="fee-period">
                    <Calendar size={20} />
                    <div>
                      <h3>{fee.academicYear}</h3>
                      <p>Semester {fee.semester}</p>
                    </div>
                  </div>
                  <div className={`status-badge ${status}`}>
                    {getStatusIcon(fee.paymentStatus)}
                    <span>{status === 'paid' ? 'PAID' : 'PENDING'}</span>
                  </div>
                </div>

                <div className="fee-breakdown">
                  <div className="fee-row">
                    <span className="fee-label">Total Fee:</span>
                    <span className="fee-amount total">{formatCurrency(fee.totalFee)}</span>
                  </div>
                  <div className="fee-row">
                    <span className="fee-label">Paid Amount:</span>
                    <span className="fee-amount paid">{formatCurrency(fee.paidAmount)}</span>
                  </div>
                  <div className="fee-row highlight">
                    <span className="fee-label">Due Amount:</span>
                    <span className="fee-amount due">{formatCurrency(fee.dueAmount)}</span>
                  </div>
                </div>

                <div className="payment-progress">
                  <div className="progress-header">
                    <span>Payment Progress</span>
                    <span className="progress-percentage">{paymentPercentage.toFixed(0)}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className={`progress-bar ${status}`}
                      style={{ width: `${paymentPercentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="fee-dates">
                  {fee.lastPaymentDate && (
                    <div className="date-item">
                      <CheckCircle size={14} />
                      <span>Last Payment: {formatDate(fee.lastPaymentDate)}</span>
                    </div>
                  )}
                  {fee.dueDate && (
                    <div className="date-item">
                      <Clock size={14} />
                      <span>Due Date: {formatDate(fee.dueDate)}</span>
                    </div>
                  )}
                </div>

                <div className="fee-actions">
                  {status === 'paid' ? (
                    <button 
                      className="action-btn download"
                      onClick={() => handleDownloadReceipt(fee)}
                    >
                      <Download size={16} />
                      Download Receipt
                    </button>
                  ) : (
                    <>
                      <button className="action-btn pay">
                        <CreditCard size={16} />
                        Pay Now
                      </button>
                      <button className="action-btn details">
                        <FileText size={16} />
                        View Details
                      </button>
                    </>
                  )}
                </div>

                <div className={`card-accent ${status}`}></div>
              </div>
            );
          })}
        </div>
      )}

      {/* Payment Timeline */}
      <div className="payment-timeline">
        <h3>📈 Payment Timeline</h3>
        <div className="timeline-container">
          {feeDetails.slice().reverse().map((fee, index) => (
            <div key={index} className="timeline-item">
              <div className={`timeline-marker ${getPaymentStatus(fee.paymentStatus)}`}>
                {getStatusIcon(fee.paymentStatus)}
              </div>
              <div className="timeline-content">
                <div className="timeline-date">{fee.academicYear} - Sem {fee.semester}</div>
                <div className="timeline-amount">{formatCurrency(fee.paidAmount)} paid</div>
                <div className="timeline-status">
                  {fee.lastPaymentDate && `on ${formatDate(fee.lastPaymentDate)}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Info */}
      <div className="payment-info-section">
        <h3>ℹ️ Payment Information</h3>
        <div className="info-cards">
          <div className="info-card">
            <div className="info-icon">
              <CreditCard size={24} />
            </div>
            <div className="info-content">
              <h4>Payment Methods</h4>
              <p>Credit/Debit Card, Net Banking, UPI, and Wallet payments accepted</p>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <Receipt size={24} />
            </div>
            <div className="info-content">
              <h4>Receipts</h4>
              <p>Download receipts anytime from your payment history</p>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon">
              <AlertCircle size={24} />
            </div>
            <div className="info-content">
              <h4>Late Payment</h4>
              <p>Late fees may apply for payments made after due date</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeeDetails;