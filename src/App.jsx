import { useMemo, useState } from 'react'
import './App.css'

const courses = [
  { id: 1, title: 'UI Design Fundamentals', instructor: 'Olivia Rhye', category: 'Design', level: 'Beginner', duration: '6h 20m', lessons: 18, rating: '4.9', students: '2.4k', progress: 68, tone: 'lavender', icon: '✳', tag: 'Bestseller' },
  { id: 2, title: 'The Complete React Guide', instructor: 'Marcel D'Souza', category: 'Development', level: 'Intermediate', duration: '12h 40m', lessons: 32, rating: '4.8', students: '8.1k', progress: 32, tone: 'mint', icon: '⌘', tag: 'Popular' },
  { id: 3, title: 'Data Analytics with Python', instructor: 'Esther Howard', category: 'Data Science', level: 'Intermediate', duration: '9h 15m', lessons: 24, rating: '4.9', students: '5.6k', progress: 0, tone: 'peach', icon: '◒', tag: 'New' },
  { id: 4, title: 'Product Strategy Masterclass', instructor: 'Cody Fisher', category: 'Business', level: 'Beginner', duration: '4h 50m', lessons: 14, rating: '4.7', students: '1.8k', progress: 0, tone: 'blue', icon: '◈', tag: 'Staff pick' },
  { id: 5, title: 'Advanced JavaScript Patterns', instructor: 'Wade Warren', category: 'Development', level: 'Advanced', duration: '8h 10m', lessons: 21, rating: '4.8', students: '3.2k', progress: 0, tone: 'yellow', icon: 'JS', tag: 'Updated' },
  { id: 6, title: 'Brand Identity Essentials', instructor: 'Jenny Wilson', category: 'Design', level: 'Beginner', duration: '5h 35m', lessons: 16, rating: '4.9', students: '2.1k', progress: 0, tone: 'pink', icon: '✺', tag: 'Bestseller' },
]

const categories = ['All courses', 'Design', 'Development', 'Data Science', 'Business']

function App() {
  const [activeNav, setActiveNav] = useState('Discover')
  const [category, setCategory] = useState('All courses')
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState([2])
  const [activeCourse, setActiveCourse] = useState(null)
  const [enrolled, setEnrolled] = useState([1, 2])

  const visibleCourses = useMemo(() => courses.filter((course) => {
    const matchesCategory = category === 'All courses' || course.category === category
    const matchesSearch = `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(search.toLowerCase())
    const matchesNav = activeNav !== 'My learning' || enrolled.includes(course.id)
    return matchesCategory && matchesSearch && matchesNav
  }), [category, search, activeNav, enrolled])

  const continueCourse = courses.find((course) => course.id === 1)
  const toggleSaved = (id) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActiveNav('Discover')} aria-label="Learnly home">
          <span className="brand-symbol">L</span><span>learnly<span className="brand-dot">.</span></span>
        </a>
        <div className="workspace-label">LEARNING SPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <button className={activeNav === 'Discover' ? 'nav-item active' : 'nav-item'} onClick={() => { setActiveNav('Discover'); setCategory('All courses') }}><span>⌕</span> Discover</button>
          <button className={activeNav === 'My learning' ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav('My learning')}><span>▤</span> My learning <span className="nav-count">2</span></button>
          <button className={activeNav === 'Saved' ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav('Saved')}><span>♡</span> Saved courses</button>
        </nav>
        <div className="sidebar-divider" />
        <div className="workspace-label">YOUR CATEGORIES</div>
        <div className="category-nav">
          {categories.slice(1).map((item) => <button key={item} className={category === item ? 'category-item selected' : 'category-item'} onClick={() => { setCategory(item); setActiveNav('Discover') }}><span className={`category-dot dot-${item.toLowerCase().replace(' ', '-')}`} />{item}</button>)}
        </div>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">✦</div><strong>Keep growing</strong><p>Small steps every day lead to big results.</p><button onClick={() => { setActiveNav('Discover'); setCategory('All courses') }}>Explore courses <span>→</span></button></div>
          <div className="profile"><div className="avatar">RJ</div><div><strong>Rohit Joshi</strong><small>Free learner</small></div><button aria-label="Profile options" className="more-button">•••</button></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Pages <span>/</span> <strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><span>⌕</span><input aria-label="Search courses" placeholder="Search for anything..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notifications">♧<i /></button>
            <div className="top-avatar">RJ</div>
          </div>
        </header>

        <div className="content-wrap">
          <section className="welcome-row">
            <div><div className="eyebrow">MONDAY, LET'S MAKE IT COUNT</div><h1>{activeNav === 'My learning' ? 'Your learning journey' : activeNav === 'Saved' ? 'Your saved courses' : 'Grow your skills,'} {activeNav === 'Discover' && <span>one lesson at a time.</span>}</h1><p>{activeNav === 'My learning' ? 'Pick up right where you left off.' : activeNav === 'Saved' ? 'Your personal collection of courses to explore.' : 'Learn something new today. Your next big opportunity starts here.'}</p></div>
            <div className="streak-card"><div className="streak-flame">♨</div><div><strong>5 day streak</strong><small>You're on fire! Keep it up.</small></div><div className="streak-days"><b> M </b><b> T </b><b> W </b><b className="today"> T </b><b> F </b><b> S </b><b> S </b></div></div>
          </section>

          {activeNav !== 'Saved' && <section className="continue-card">
            <div className="continue-copy"><div className="continue-label"><span /> CONTINUE LEARNING</div><h2>{continueCourse.title}</h2><p>Pick up where you left off and keep your momentum going.</p><div className="progress-meta"><span>Course progress</span><strong>68% complete</strong></div><div className="progress-track"><span style={{ width: '68%' }} /></div><button className="continue-button" onClick={() => setActiveCourse(continueCourse)}>Continue learning <span>→</span></button></div>
            <div className="continue-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-shape">✳</div><div className="art-note note-one">✦</div><div className="art-note note-two">✧</div><div className="art-caption">DESIGN<br/>YOUR FUTURE</div></div>
          </section>}

          <section className="stats-row" aria-label="Learning statistics">
            <div className="stat-card"><span className="stat-icon purple">▤</span><div><small>Courses in progress</small><strong>02</strong></div><span className="stat-trend">↗ +1 this week</span></div>
            <div className="stat-card"><span className="stat-icon orange">◷</span><div><small>Learning hours</small><strong>24.5 <em>hrs</em></strong></div><span className="stat-trend">↗ +12% this week</span></div>
            <div className="stat-card"><span className="stat-icon green">♧</span><div><small>Certificates earned</small><strong>03</strong></div><span className="stat-muted">Keep it going</span></div>
          </section>

          <section className="courses-section">
            <div className="section-heading"><div><div className="eyebrow">CURATED FOR YOU</div><h2>{activeNav === 'My learning' ? 'Pick up where you left off' : activeNav === 'Saved' ? 'Saved for later' : 'Explore popular courses'}</h2></div><button className="view-all" onClick={() => { setActiveNav('Discover'); setCategory('All courses'); setSearch('') }}>View all courses <span>→</span></button></div>
            <div className="filter-row"><div className="filter-pills">{categories.map((item) => <button key={item} className={category === item ? 'filter-pill chosen' : 'filter-pill'} onClick={() => { setCategory(item); if (activeNav === 'Saved') setActiveNav('Discover') }}>{item}</button>)}</div><button className="sort-button" onClick={() => setCategory('All courses')}>☷ <span>Reset filters</span></button></div>
            <div className="course-grid">
              {(activeNav === 'Saved' ? visibleCourses.filter((course) => saved.includes(course.id)) : activeNav === 'My learning' ? visibleCourses : visibleCourses).map((course) => <article className="course-card" key={course.id}>
                <div className={`course-art ${course.tone}`}><span className="course-tag">{course.tag}</span><button className={saved.includes(course.id) ? 'save-button saved' : 'save-button'} onClick={() => toggleSaved(course.id)} aria-label={saved.includes(course.id) ? 'Remove saved course' : 'Save course'}>{saved.includes(course.id) ? '♥' : '♡'}</button><div className="course-illustration">{course.icon}</div><span className="art-category">{course.category.toUpperCase()}</span></div>
                <div className="course-info"><div className="course-meta"><span>{course.level}</span><span>•</span><span>{course.duration}</span></div><h3>{course.title}</h3><div className="instructor"><span className="instructor-avatar">{course.instructor.split(' ').map((part) => part[0]).join('')}</span>{course.instructor}</div><div className="course-footer"><span className="rating">★ {course.rating} <small>({course.students})</small></span><button onClick={() => setActiveCourse(course)}>{course.progress ? 'Resume course' : enrolled.includes(course.id) ? 'Open course' : 'View course'} <span>→</span></button></div></div>
              </article>)}
            </div>
            {visibleCourses.length === 0 && <div className="empty-state"><span>⌕</span><h3>No courses found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setSearch(''); setCategory('All courses'); setActiveNav('Discover') }}>Clear filters</button></div>}
          </section>
          <footer className="page-footer">© 2026 Learnly. Learn at your own pace.</footer>
        </div>
      </main>

      {activeCourse && <div className="modal-backdrop" role="presentation" onClick={() => setActiveCourse(null)}><section className="course-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close course details" onClick={() => setActiveCourse(null)}>×</button><div className={`modal-art ${activeCourse.tone}`}>{activeCourse.icon}</div><div className="eyebrow">{activeCourse.category} · {activeCourse.level}</div><h2 id="modal-title">{activeCourse.title}</h2><p>Learn practical skills with guided lessons, hands-on exercises and a clear path to mastery.</p><div className="modal-details"><span>◷ {activeCourse.duration}</span><span>▤ {activeCourse.lessons} lessons</span><span>★ {activeCourse.rating} rating</span></div><button className="continue-button modal-cta" onClick={() => { setEnrolled((items) => items.includes(activeCourse.id) ? items : [...items, activeCourse.id]); setActiveNav('My learning'); setActiveCourse(null) }}>{enrolled.includes(activeCourse.id) ? 'Continue course' : 'Enroll in course'} <span>→</span></button></section></div>}
    </div>
  )
}

export default App
