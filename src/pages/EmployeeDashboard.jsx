
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Star, Calendar, LogOut, TrendingUp } from 'lucide-react';

function EmployeeDashboard({ email, onLogout }) {
  const [employee, setEmployee] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyReviews();
  }, [email]);

  const fetchMyReviews = async () => {
    setLoading(true);
    setError('');

    // Find the logged-in employee
    const { data: employeeData, error: employeeError } =
      await supabase
        .from('employees')
        .select('*')
        .eq('email', email)
        .eq('role', 'employee')
        .single();

    if (employeeError || !employeeData) {
      setError('Employee account not found.');
      setLoading(false);
      return;
    }

    setEmployee(employeeData);

    // Fetch only this employee's reviews
    const { data: reviewData, error: reviewError } =
      await supabase
        .from('reviews')
        .select('*')
        .eq('employee_id', employeeData.id)
        .order('review_month', { ascending: false });

    if (reviewError) {
      setError(reviewError.message);
    } else {
      setReviews(reviewData || []);
    }

    setLoading(false);
  };

  const getAverage = (review) => {
    return (
      (review.output_quality +
        review.attendance +
        review.teamwork) / 3
    ).toFixed(1);
  };

  const overallAverage = reviews.length
    ? (
        reviews.reduce(
          (sum, review) =>
            sum +
            review.output_quality +
            review.attendance +
            review.teamwork,
          0
        ) / (reviews.length * 3)
      ).toFixed(1)
    : '0.0';

  const formatMonth = (date) => {
    return new Date(date + 'T00:00:00').toLocaleDateString(
      'en-IN',
      { month: 'long', year: 'numeric' }
    );
  };

  const Rating = ({ label, value }) => (
    <div className="employee-rating">
      <span>{label}</span>
      <strong>
        {value}/5 <Star size={15} fill="#f5b942" color="#f5b942" />
      </strong>
    </div>
  );

  if (loading) {
    return <div className="employee-loading">Loading your performance...</div>;
  }

  if (error) {
    return (
      <div className="employee-loading">
        <p>{error}</p>
        <button onClick={onLogout}>Back to Login</button>
      </div>
    );
  }

  return (
    <div className="employee-dashboard">

      <header className="employee-header">
        <div>
          <h1>Crystal People</h1>
          <p>My Performance Workspace</p>
        </div>

        <button onClick={onLogout}>
          <LogOut size={17} /> Logout
        </button>
      </header>

      <main className="employee-content">

        <section className="employee-welcome">
          <div>
            <p>EMPLOYEE WORKSPACE</p>
            <h2>Hello, {employee?.name}!</h2>
            <span>Here is your monthly performance overview.</span>
          </div>
          <div className="employee-avatar">
            {employee?.name?.charAt(0)}
          </div>
        </section>

        <section className="employee-stats">

          <div className="employee-stat-card">
            <Calendar size={23} />
            <p>Total Reviews</p>
            <h2>{reviews.length}</h2>
          </div>

          <div className="employee-stat-card">
            <TrendingUp size={23} />
            <p>Overall Average</p>
            <h2>{overallAverage}/5</h2>
          </div>

        </section>

        <section className="timeline-section">
          <div className="timeline-heading">
            <div>
              <h2>Performance History</h2>
              <p>Your monthly reviews and manager feedback</p>
            </div>
          </div>

          {reviews.length === 0 ? (
            <div className="empty-reviews">
              <Calendar size={35} />
              <h3>No reviews yet</h3>
              <p>Your monthly performance reviews will appear here.</p>
            </div>
          ) : (
            <div className="review-timeline">

              {reviews.map((review) => (
                <article className="timeline-card" key={review.id}>

                  <div className="timeline-date">
                    <Calendar size={17} />
                    {formatMonth(review.review_month)}
                  </div>

                  <div className="timeline-card-content">

                    <div className="review-score-header">
                      <h3>Monthly Performance Review</h3>
                      <span className="average-badge">
                        {getAverage(review)}/5 Average
                      </span>
                    </div>

                    <div className="employee-ratings-grid">

                      <Rating
                        label="Output Quality"
                        value={review.output_quality}
                      />

                      <Rating
                        label="Attendance"
                        value={review.attendance}
                      />

                      <Rating
                        label="Teamwork"
                        value={review.teamwork}
                      />

                    </div>

                    <div className="manager-feedback">
                      <h4>Manager Feedback</h4>
                      <p>{review.comment}</p>
                    </div>

                  </div>
                </article>
              ))}

            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default EmployeeDashboard;
