import React, { useState } from 'react';
import { portfolioData } from '../data';

const INITIAL_VISIBLE_COUNT = 4;

/**
 * Full-width Certifications list aligned with Education cards, showing 4 items initially
 * with a "Show All" toggle to expand/collapse the remaining certificates.
 */
const CertificationsList = ({ sectionHeadingStyle, sectionLineStyle, cardStyle, badgeStyle }) => {
  const [showAll, setShowAll] = useState(false);
  const certifications = portfolioData.certificationList;
  const visibleCerts = showAll ? certifications : certifications.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = certifications.length > INITIAL_VISIBLE_COUNT;

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <h3 style={sectionHeadingStyle}>
        <span style={sectionLineStyle}></span>
        Certifications
        <span style={sectionLineStyle}></span>
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {visibleCerts.map((cert, idx) => (
          <div
            key={cert.id}
            className="exp-card cert-item-anim"
            style={{
              ...cardStyle,
              borderTop: `3px solid ${cert.color}`,
              background: cert.bgColor,
              animationDelay: showAll && idx >= INITIAL_VISIBLE_COUNT ? `${(idx - INITIAL_VISIBLE_COUNT) * 60}ms` : '0ms',
            }}
          >
            {/* Header Row: White Circle Brand Logo + Title/Issuer + Date */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 280px', minWidth: 0 }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    minWidth: '52px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    border: `2px solid ${cert.color}66`,
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    boxShadow: `0 4px 16px rgba(0, 0, 0, 0.3), 0 0 12px ${cert.color}22`,
                  }}
                >
                  <img
                    src={cert.logo}
                    alt={`${cert.issuer} logo`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      borderRadius: cert.brand === 'postman' || cert.brand === 'tau' ? '50%' : '0',
                    }}
                  />
                </div>

                <div style={{ minWidth: 0 }}>
                  <h4 style={{ color: cert.color, fontSize: '1.2rem', margin: '0 0 4px', fontWeight: '700' }}>
                    {cert.title}
                  </h4>
                  <p style={{ color: 'var(--accent)', fontSize: '0.9rem', margin: 0, opacity: 0.85 }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div style={{ ...badgeStyle, backgroundColor: `${cert.color}22`, color: cert.color, border: `1px solid ${cert.color}44` }}>
                {cert.date}
              </div>
            </div>

            {/* Description */}
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: '1.6' }}>
              {cert.description}
            </p>

            {/* Footer Metadata (Credential ID / Verification Link) */}
            {(cert.credentialId || cert.verifyUrl) && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '10px', borderTop: '1px solid rgba(148, 163, 184, 0.14)' }}>
                {cert.credentialId && (
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                    Credential ID: <strong style={{ color: 'var(--text-primary)' }}>{cert.credentialId}</strong>
                  </span>
                )}
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.85rem', fontWeight: '600', color: cert.color, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    Verify Certificate ↗
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {hasMore && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cert-toggle-btn"
          >
            <span>{showAll ? 'Show Less' : `Show All Certifications (${certifications.length})`}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: showAll ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.25s ease',
              }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      )}

      <style>{`
        .cert-item-anim {
          animation: fadeIn 0.45s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        .cert-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 28px;
          border-radius: 50px;
          background: rgba(56, 189, 248, 0.1);
          color: var(--accent);
          border: 1px solid rgba(56, 189, 248, 0.35);
          font-family: 'Outfit', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .cert-toggle-btn:hover {
          background: rgba(56, 189, 248, 0.2);
          border-color: rgba(56, 189, 248, 0.65);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(56, 189, 248, 0.2);
        }
      `}</style>
    </div>
  );
};

export default CertificationsList;
