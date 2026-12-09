
// import { useEffect, useState } from 'react';
// import { supabase } from '../lib/supabase';
// import { Users, ClipboardList, Star, LogOut } from 'lucide-react';

// function ManagerDashboard({ onLogout }) {
//   const [employees, setEmployees] = useState([]);
//   const [selectedEmployee, setSelectedEmployee] = useState('');
//   const [quality, setQuality] = useState(3);
//   const [attendance, setAttendance] = useState(3);
//   const [teamwork, setTeamwork] = useState(3);
//   const [comment, setComment] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState('');
//   const [reviewedCount, setReviewedCount] = useState(0);

//   const currentMonth = new Date().toISOString().slice(0, 7) + '-01';

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     setLoading(true);

//     const { data, error } = await supabase
//       .from('employees')
//       .select('*')
//       .eq('role', 'employee')
//       .order('name');

//     if (error) {
//       setMessage(error.message);
//     } else {
//       setEmployees(data || []);
//     }

//     const { data: reviews } = await supabase
//       .from('reviews')
//       .select('employee_id')
//       .eq('review_month', currentMonth);

//     setReviewedCount(reviews?.length || 0);
//     setLoading(false);
//   };

//   const submitReview = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     if (!selectedEmployee) {
//       setMessage('Please select an employee.');
//       return;
//     }

//     const { error } = await supabase
//       .from('reviews')
//       .insert([{
//         employee_id: selectedEmployee,
//         output_quality: quality,
//         attendance: attendance,
//         teamwork: teamwork,
//         comment: comment,
//         review_month: currentMonth
//       }]);

//     if (error) {
//       setMessage(
//         error.code === '23505'
//           ? 'This employee has already been reviewed this month.'
//           : error.message
//       );
//       return;
//     }

//     setMessage('Review submitted successfully!');

//     setQuality(3);
//     setAttendance(3);
//     setTeamwork(3);
//     setComment('');
//     setSelectedEmployee('');

//     fetchEmployees();
//   };

//   const pendingCount = employees.length - reviewedCount;

//   const Rating = ({ label, value, setValue }) => (
//     <div className="rating-group">
//       <label>{label}</label>
//       <div className="rating-buttons">
//         {[1, 2, 3, 4, 5].map((num) => (
//           <button
//             type="button"
//             key={num}
//             className={value === num ? 'rating-active' : ''}
//             onClick={() => setValue(num)}
//           >
//             {num}
//             <Star size={13} />
//           </button>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     <div className="dashboard">

//       <aside className="sidebar">
//         <h2>Crystal People</h2>
//         <p className="side-label">MANAGEMENT</p>
//         <div className="side-item active">
//           <ClipboardList size={18} />
//           Dashboard
//         </div>
//         <div className="side-item">
//           <Users size={18} />
//           Employees
//         </div>
//         <button className="logout-btn" onClick={onLogout}>
//           <LogOut size={18} /> Logout
//         </button>
//       </aside>

//       <main className="dashboard-main">

//         <header className="dashboard-header">
//           <div>
//             <h1>Manager Dashboard</h1>
//             <p>Manage your team's monthly performance.</p>
//           </div>
//           <span className="role-badge">Manager</span>
//         </header>

//         <section className="stats-grid">

//           <div className="stat-card">
//             <Users size={24} />
//             <p>Total Employees</p>
//             <h2>{employees.length}</h2>
//           </div>

//           <div className="stat-card">
//             <ClipboardList size={24} />
//             <p>Reviewed This Month</p>
//             <h2>{reviewedCount}</h2>
//           </div>

//           <div className="stat-card">
//             <Star size={24} />
//             <p>Pending Reviews</p>
//             <h2>{Math.max(0, pendingCount)}</h2>
//           </div>

//         </section>

//         <section className="review-card">
//           <h2>Submit Monthly Review</h2>
//           <p className="form-description">
//             Evaluate employee performance across three dimensions.
//           </p>

//           <form onSubmit={submitReview}>

//             <label>Select Employee</label>
//             <select
//               value={selectedEmployee}
//               onChange={(e) => setSelectedEmployee(e.target.value)}
//               required
//             >
//               <option value="">Choose an employee</option>
//               {employees.map((emp) => (
//                 <option key={emp.id} value={emp.id}>
//                   {emp.name} ({emp.email})
//                 </option>
//               ))}
//             </select>

//             <Rating
//               label="Output Quality"
//               value={quality}
//               setValue={setQuality}
//             />

//             <Rating
//               label="Attendance"
//               value={attendance}
//               setValue={setAttendance}
//             />

//             <Rating
//               label="Teamwork"
//               value={teamwork}
//               setValue={setTeamwork}
//             />

//             <label>Manager Feedback</label>
//             <textarea
//               rows="4"
//               placeholder="Write specific feedback about the employee's performance..."
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//               required
//             />

//             <button className="submit-review" type="submit">
//               Submit Review
//             </button>

//             {message && (
//               <p className="status-message">{message}</p>
//             )}

//           </form>
//         </section>

//         {loading && <p>Loading employees...</p>}

//       </main>
//     </div>
//   );
// }

// export default ManagerDashboard;









import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import {
  Users,
  ClipboardList,
  Star,
  LogOut,
  BrainCircuit,
  Sparkles,
  TrendingUp
} from 'lucide-react';

function ManagerDashboard({ onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [quality, setQuality] = useState(3);
  const [attendance, setAttendance] = useState(3);
  const [teamwork, setTeamwork] = useState(3);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [reviewedCount, setReviewedCount] = useState(0);

  // AI states
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState('');
  const [aiError, setAiError] = useState('');

  const currentMonth = new Date().toISOString().slice(0, 7) + '-01';

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('role', 'employee')
      .order('name');

    if (error) {
      setMessage(error.message);
    } else {
      setEmployees(data || []);
    }

    const { data: reviews } = await supabase
      .from('reviews')
      .select('employee_id')
      .eq('review_month', currentMonth);

    setReviewedCount(reviews?.length || 0);
    setLoading(false);
  };

  // Submit monthly review
  const submitReview = async (e) => {
    e.preventDefault();
    setMessage('');
    setAiInsights('');
    setAiError('');

    if (!selectedEmployee) {
      setMessage('Please select an employee.');
      return;
    }

    const { error } = await supabase
      .from('reviews')
      .insert([{
        employee_id: selectedEmployee,
        output_quality: quality,
        attendance: attendance,
        teamwork: teamwork,
        comment: comment,
        review_month: currentMonth
      }]);

    if (error) {
      setMessage(
        error.code === '23505'
          ? 'This employee has already been reviewed this month.'
          : error.message
      );
      return;
    }

    setMessage('Review submitted successfully!');

    setQuality(3);
    setAttendance(3);
    setTeamwork(3);
    setComment('');
    setSelectedEmployee('');

    fetchEmployees();
  };

  // Generate Gemini AI insights
  const generateAIInsights = async () => {
    if (!selectedEmployee) {
      setAiError('Please select an employee first.');
      return;
    }

    setAiLoading(true);
    setAiInsights('');
    setAiError('');

    try {
      const employee = employees.find(
        emp => emp.id === selectedEmployee
      );

      // Fetch employee's review history from Supabase
      const { data: reviews, error } = await supabase
        .from('reviews')
        .select(`
          output_quality,
          attendance,
          teamwork,
          comment,
          review_month
        `)
        .eq('employee_id', selectedEmployee)
        .order('review_month', { ascending: false })
        .limit(3);

      if (error) {
        throw new Error(error.message);
      }

      if (!reviews || reviews.length === 0) {
        throw new Error(
          'This employee has no submitted reviews yet. Submit a review first.'
        );
      }

      // Send review history to Gemini backend
      console.log("Employee:", employee);
console.log("Employee name:", employee?.name);
console.log("Reviews:", reviews);
      const response = await fetch("https://crystal-people-lite-production-53043915.up.railway.app/api/ai/analyze", {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            employeeName: employee.name,
            reviews: reviews
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || 'Unable to generate AI insights.'
        );
      }

      setAiInsights(result.insights);

    } catch (error) {
      setAiError(error.message);
    } finally {
      setAiLoading(false);
    }
  };

  const pendingCount = employees.length - reviewedCount;

  const Rating = ({ label, value, setValue }) => (
    <div className="rating-group">
      <label>{label}</label>

      <div className="rating-buttons">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            type="button"
            key={num}
            className={value === num ? 'rating-active' : ''}
            onClick={() => setValue(num)}
          >
            {num}
            <Star size={13} />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>Crystal People</h2>

        <p className="side-label">MANAGEMENT</p>

        <div className="side-item active">
          <ClipboardList size={18} />
          Dashboard
        </div>

        <div className="side-item">
          <Users size={18} />
          Employees
        </div>

        <button className="logout-btn" onClick={onLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Manager Dashboard</h1>
            <p>Manage your team's monthly performance.</p>
          </div>

          <span className="role-badge">Manager</span>
        </header>

        {/* Statistics */}

        <section className="stats-grid">

          <div className="stat-card">
            <Users size={24} />
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
          </div>

          <div className="stat-card">
            <ClipboardList size={24} />
            <p>Reviewed This Month</p>
            <h2>{reviewedCount}</h2>
          </div>

          <div className="stat-card">
            <Star size={24} />
            <p>Pending Reviews</p>
            <h2>{Math.max(0, pendingCount)}</h2>
          </div>

        </section>

        {/* Monthly Review Form */}

        <section className="review-card">

          <h2>Submit Monthly Review</h2>

          <p className="form-description">
            Evaluate employee performance across three dimensions.
          </p>

          <form onSubmit={submitReview}>

            <label>Select Employee</label>

            <select
              value={selectedEmployee}
              onChange={(e) => {
                setSelectedEmployee(e.target.value);
                setAiInsights('');
                setAiError('');
              }}
              required
            >
              <option value="">Choose an employee</option>

              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.email})
                </option>
              ))}
            </select>

            <Rating
              label="Output Quality"
              value={quality}
              setValue={setQuality}
            />

            <Rating
              label="Attendance"
              value={attendance}
              setValue={setAttendance}
            />

            <Rating
              label="Teamwork"
              value={teamwork}
              setValue={setTeamwork}
            />

            <label>Manager Feedback</label>

            <textarea
              rows="4"
              placeholder="Write specific feedback about the employee's performance..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />

            <button className="submit-review" type="submit">
              Submit Review
            </button>

            {message && (
              <p className="status-message">{message}</p>
            )}

          </form>
        </section>

        {/* AI Performance Analysis */}

        <section className="ai-section">

          <div className="ai-heading">
            <div className="ai-icon">
              <BrainCircuit size={25} />
            </div>

            <div>
              <h2>AI Performance Insights</h2>
              <p>
                Get intelligent insights from employee review history.
              </p>
            </div>
          </div>

          <button
            className="ai-button"
            onClick={generateAIInsights}
            disabled={!selectedEmployee || aiLoading}
          >
            {aiLoading ? (
              <>
                <span className="ai-spinner"></span>
                Analysing Performance...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate AI Analysis
              </>
            )}
          </button>

          {aiError && (
            <p className="ai-error">{aiError}</p>
          )}

          {aiInsights && (
            <div className="ai-result">

              <h3>
                <TrendingUp size={20} />
                AI Analysis Result
              </h3>

              <div className="ai-result-content">
                {aiInsights}
              </div>

              <p className="ai-disclaimer">
                AI-generated suggestions are for guidance.
                Managers should verify insights before taking action.
              </p>

            </div>
          )}

        </section>

        {loading && <p>Loading employees...</p>}

      </main>
    </div>
  );
}

export default ManagerDashboard;
