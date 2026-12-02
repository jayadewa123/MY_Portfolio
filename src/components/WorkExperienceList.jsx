import React from 'react';
import { portfolioData } from '../data';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Parses an ISO date string (YYYY-MM-DD) into a local Date at the end of that day
 * so status transitions occur cleanly only after the end date has passed locally.
 */
const parseLocalEndOfDay = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day, 23, 59, 59, 999);
};

/**
 * Formats YYYY-MM-DD as "Mon YYYY" (e.g., "Nov 2026").
 */
const formatMonthYear = (isoDate) => {
  const [year, month] = isoDate.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
};

/**
 * Formats YYYY-MM-DD as "Mon D, YYYY" (e.g., "Nov 17, 2026").
 */
const formatFullDate = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${day}, ${year}`;
};

/**
 * Renders the Work Experience timeline section, automatically switching each entry
 * from "Present" to its completed period and status after endDate passes.
 */
const WorkExperienceList = ({
  sectionHeadingStyle,
  sectionLineStyle,
  timelineStyle,
  timelineItemStyle,
  dotStyle,
  cardStyle,
  badgeStyle,
}) => {
  const experiences = portfolioData.experience || [];
  const now = new Date();

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto 80px' }}>
      <h3 style={sectionHeadingStyle}>
        <span style={sectionLineStyle}></span>
        Experience
        <span style={sectionLineStyle}></span>
      </h3>

      <div style={timelineStyle}>
        {experiences.map((exp) => {
          const isCompleted = exp.endDate ? now > parseLocalEndOfDay(exp.endDate) : false;
          const periodLabel = isCompleted
            ? `${formatMonthYear(exp.startDate)} - ${formatMonthYear(exp.endDate)}`
            : `${formatMonthYear(exp.startDate)} - Present`;
          const statusLabel = isCompleted ? exp.completedStatus : exp.activeStatus;
          const statusDotColor = isCompleted ? exp.color : '#10b981';

          return (
            <div key={exp.id} className="timeline-item-anim" style={timelineItemStyle}>
              <div
                style={{
                  ...dotStyle,
                  backgroundColor: statusDotColor,
                  boxShadow: `0 0 15px ${statusDotColor}`,
                }}
              ></div>

              <div className="exp-card" style={{ ...cardStyle, borderTop: `3px solid ${exp.color}` }}>
                {/* Header: Circular Logo + Role/Company + Period Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 280px', minWidth: 0 }}>
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        minWidth: '54px',
                        borderRadius: '50%',
                        backgroundColor: '#000000',
                        border: '2px solid rgba(255, 255, 255, 0.85)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        boxShadow: `0 4px 16px rgba(0, 0, 0, 0.45), 0 0 14px ${exp.color}33`,
                      }}
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          borderRadius: '50%',
                        }}
                      />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1.22rem', margin: '0 0 6px', fontWeight: '700' }}>
                        {exp.role}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <p style={{ color: 'var(--accent)', fontSize: '0.98rem', margin: 0, fontWeight: '600' }}>
                          {exp.company}
                        </p>
                        {exp.companyTag && (
                          <span
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              padding: '2px 10px',
                              borderRadius: '999px',
                              backgroundColor: 'rgba(56, 189, 248, 0.14)',
                              color: exp.color,
                              border: `1px solid ${exp.color}44`,
                            }}
                          >
                            {exp.companyTag}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      ...badgeStyle,
                      backgroundColor: isCompleted ? `${exp.color}22` : 'rgba(16, 185, 129, 0.14)',
                      color: isCompleted ? exp.color : '#34d399',
                      border: `1px solid ${isCompleted ? `${exp.color}44` : 'rgba(16, 185, 129, 0.4)'}`,
                    }}
                  >
                    {periodLabel}
                  </div>
                </div>

                {/* Description */}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, lineHeight: '1.65' }}>
                  {exp.description}
                </p>

                {/* Skill / Highlight Pills */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: '600',
                          padding: '4px 12px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(56, 189, 248, 0.08)',
                          color: 'var(--text-primary)',
                          border: '1px solid rgba(56, 189, 248, 0.22)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Status Footer */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', paddingTop: '8px', borderTop: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      className={!isCompleted ? 'exp-live-dot' : ''}
                      style={{
                        width: '9px',
                        height: '9px',
                        borderRadius: '50%',
                        backgroundColor: statusDotColor,
                        display: 'inline-block',
                      }}
                    ></span>
                    <span style={{ color: isCompleted ? 'var(--text-primary)' : '#34d399', fontWeight: '600' }}>
                      {statusLabel}
                    </span>
                  </p>

                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {formatFullDate(exp.startDate)} – {formatFullDate(exp.endDate)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes expPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.25); }
        }
        .exp-live-dot {
          animation: expPulse 1.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default WorkExperienceList;
