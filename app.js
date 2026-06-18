// DYU Bootcamp Career Hub - Application Logic
 
 document.addEventListener('DOMContentLoaded', () => {
   // --- STATE ---
   const state = {
     currentView: 'portal-view',
    isLoggedIn: false,
    intendedTarget: 'dashboard',
    loggedUser: null,
    users: JSON.parse(localStorage.getItem('dyu_users')) || [
      { email: 'student@dongyang.ac.kr', password: '123', name: '김동양', major: '컴퓨터소프트웨어공학과', grade: '3학년', targetJob: '웹 풀스택 개발자' }
    ],
    userProfile: {
      name: '김동양',
      major: '컴퓨터소프트웨어공학과',
      grade: '3학년',
      targetJob: '웹 풀스택 개발자',
      skills: ['Java', 'JavaScript', 'SQL', 'AWS'],
      resume: null, // { name: '', size: '' }
      projects: [
        {
          id: 1,
          name: 'IoT 기반 스마트 홈 웹 서비스',
          desc: '부트캠프 최종 프로젝트, 아두이노 센서 데이터 모니터링 대시보드 구현',
          tech: ['Node.js', 'MySQL', 'AWS EC2'],
          link: 'https://github.com/dongyang/smart-home'
        }
      ],
      checklist: {
        course: true,
        cert: true,
        portfolio: true, // initial project exists
        resume: false
      }
    },
    companies: [
      {
        id: 1,
        name: '메가존클라우드 (Megazone)',
        job: '클라우드 MSP 인프라 운영자',
        desc: 'AWS, Azure 등 멀티 클라우드 인프라 마이그레이션 및 관리 실무자를 채용합니다. DYU 클라우드 부트캠프 수료생 우대.',
        salary: '연봉 3,600 - 4,000만원',
        location: '서울 강남구',
        skills: ['AWS', 'Linux', 'Docker', 'Network'],
        baseScore: 88,
        matchSkills: ['AWS'],
        applied: false,
        category: 'cloud'
      },
      {
        id: 2,
        name: '웹케시 (Webcash)',
        job: 'B2B 핀테크 웹 Full-Stack 개발자',
        desc: '기업 금융 Open API 연동 및 웹 플랫폼 개발 업무를 담당합니다. Java/Spring Boot 개발 역량 보유자 우대.',
        salary: '연봉 3,800만원 이상',
        location: '서울 영등포구 (본사)',
        skills: ['Java', 'JavaScript', 'Spring Boot', 'SQL'],
        baseScore: 92,
        matchSkills: ['Java', 'JavaScript', 'SQL'],
        applied: false,
        category: 'web'
      },
      {
        id: 3,
        name: '티맥스소프트 (TmaxSoft)',
        job: 'Middleware 솔루션 백엔드 개발',
        desc: '국산 미들웨어 프레임워크 유지보수 및 차세대 엔터프라이즈 솔루션 개발. 컴퓨터공학/소프트웨어 전공자 필수.',
        salary: '연봉 4,000만원 이상',
        location: '경기 성남시 분당구',
        skills: ['Java', 'C++', 'SQL', 'Data Structure'],
        baseScore: 78,
        matchSkills: ['Java', 'SQL'],
        applied: false,
        category: 'web'
      },
      {
        id: 4,
        name: '인성정보 (Insung Info)',
        job: '네트워크 & 가상화 엔지니어',
        desc: '시스코 네트워크 장비 및 하이퍼바이저 구축 운영. 정보통신/네트워크 전공 지식 보유 및 자격증 우대.',
        salary: '연봉 3,500 - 3,800만원',
        location: '서울 송파구',
        skills: ['Network', 'Linux', 'Cisco', 'AWS'],
        baseScore: 65,
        matchSkills: ['AWS'],
        applied: false,
        category: 'cloud'
      },
      {
        id: 5,
        name: '더존비즈온 (Douzone)',
        job: 'Cloud ERP 서비스 프론트엔드',
        desc: 'React 기반 ERP 서비스 고도화 및 퍼블리싱 업무. UI/UX 디자인 감각 및 프론트엔드 프레임워크 이해도가 높은 분.',
        salary: '연봉 3,700 - 4,200만원',
        location: '서울 중구 (D-Euljiro)',
        skills: ['JavaScript', 'React', 'HTML/CSS', 'TypeScript'],
        baseScore: 75,
        matchSkills: ['JavaScript'],
        applied: false,
        category: 'web'
      }
    ],
    posts: [
      {
        id: 1,
        author: '이동양',
        dept: '인공지능소프트웨어학과 (4학년)',
        content: '이번에 AWS Cloud Practitioner 자격증 합격했습니다! 덤프 문제 모음집이랑 노션 요약본 필요하신 분 댓글 달아주시면 공유해 드릴게요. 부트캠프 클라우드 수업 들은 게 도움 많이 됐습니다. 👍',
        time: '20분 전',
        likes: 12,
        liked: false,
        comments: 4
      },
      {
        id: 2,
        author: '박미래',
        dept: '컴퓨터소프트웨어공학과 (3학년)',
        content: '부트캠프 최종 프로젝트 깃허브 오픈했습니다! Node.js랑 AWS EC2에 자동 배포 파이프라인 구축했는데 코드 보러 오세요. 코드에 고쳐야 할 점 피드백 주시면 달게 받겠습니다! \n👉 https://github.com/mirae-p/dyu-iot-project',
        time: '2시간 전',
        likes: 8,
        liked: false,
        comments: 2
      },
      {
        id: 3,
        author: '최지원',
        dept: '정보통신공학과 (4학년)',
        content: '취업지원센터 대면 모의면접 컨설팅 다녀왔어요! 자소서 들고 가면 피드백 꼼꼼하게 해 주시네요. 특히 부트캠프 수료 내용 어떻게 자소서 프로젝트 항목에 녹여야 하는지 조언해 주신 게 완전 꿀팁이었습니다. 다들 꼭 가보세요!',
        time: '5시간 전',
        likes: 15,
        liked: false,
        comments: 0
      }
    ],
    studyGroups: [
      { id: 1, title: '정보처리기사 필기/실기 대비반', members: '4/6명', joined: false },
      { id: 2, title: 'React 포트폴리오 프로젝트 모임', members: '3/4명', joined: false },
      { id: 3, title: '코딩테스트 대비 파이썬 스터디', members: '5/8명', joined: false }
    ]
  };

  // --- MOCK AI DATA FOR DEPARTMENTS/ROLES ---
  const aiKnowledgeBase = {
    '컴퓨터소프트웨어공학과': {
      '웹 풀스택 개발자': {
        roadmap: [
          { step: 1, title: 'Core 스택 강화', desc: 'Java/Spring Boot 백엔드와 React 프론트엔드 연동 실무 프로젝트 수행' },
          { step: 2, title: 'DB 및 배포 최적화', desc: 'MySQL 인덱스 튜닝 및 AWS Elastic Beanstalk를 활용한 웹 서비스 클라우드 배포 실습' },
          { step: 3, title: '포트폴리오 고도화', desc: '협업 및 Git Flow 전략 적용, 프로젝트 CI/CD 파이프라인(Github Actions) 적용' }
        ],
        certs: ['정보처리기사', 'SQLD', 'AWS Cloud Practitioner'],
        companies: ['웹케시', '더존비즈온', '티맥스소프트'],
        bootcamps: ['K-Digital Training Full-Stack 웹 개발자 양성 과정']
      },
      '백엔드 엔지니어': {
        roadmap: [
          { step: 1, title: '웹 아키텍처 이해', desc: 'MVC 패턴 및 RESTful API 설계 규칙 마스터, 데이터 직렬화/역직렬화 실습' },
          { step: 2, title: '데이터베이스 및 쿼리 최적화', desc: 'RDB 설계(3정규화) 및 JPA(Java Persistence API) 학습, Redis 캐싱 적용' },
          { step: 3, title: '대규모 트래픽 대비', desc: '멀티 스레드 프로그래밍, Nginx 로드밸런싱 및 분산 데이터베이스 이해' }
        ],
        certs: ['정보처리기사', 'SQLD', 'AWS Solutions Architect Associate'],
        companies: ['티맥스소프트', '웹케시', '네이버 클라우드'],
        bootcamps: ['백엔드 대용량 트래픽 처리 집중 실무 캠프']
      },
      '클라우드 인프라 엔지니어': {
        roadmap: [
          { step: 1, title: '네트워크 및 OS 기초', desc: 'Linux 시스템 핵심 명령어 마스터, TCP/IP 서브네팅 및 방화벽 설정 실습' },
          { step: 2, title: '클라우드 아키텍처 설계', desc: 'AWS VPC 구조 설계, EC2/RDS 인스턴스 이중화, IAM 보안 보안 설정 구축' },
          { step: 3, title: 'IaC & 컨테이너 가상화', desc: 'Docker 컨테이너화 및 Kubernetes 기초, Terraform을 이용한 코드형 인프라 관리' }
        ],
        certs: ['AWS Solutions Architect', '리눅스마스터 1급', 'CCNA (네트워크)'],
        companies: ['메가존클라우드', '인성정보', '베스핀글로벌'],
        bootcamps: ['클라우드 아키텍처 구축 실무 캠프']
      }
    },
    '인공지능소프트웨어학과': {
      'AI/데이터 엔지니어': {
        roadmap: [
          { step: 1, title: '수학 및 알고리즘 기초', desc: 'Python 넘파이/판다스 데이터 전처리 및 선형대수학 기본 개념 학습' },
          { step: 2, title: '머신러닝 & 딥러닝 모델링', desc: 'Scikit-Learn 기반 지도/비지도 학습 구현 및 PyTorch 프레임워크 학습' },
          { step: 3, title: 'MLOps 및 파이프라인 구축', desc: 'FastAPI를 이용한 모델 서빙 API 구현 및 Docker 컨테이너 기반 모델 배포' }
        ],
        certs: ['ADsP (데이터분석준전문가)', '정보처리기사', 'TensorFlow Developer Certificate'],
        companies: ['카카오엔터프라이즈', '솔트룩스', '마인즈랩'],
        bootcamps: ['인공지능 기반 AI 모델러 개발자 부트캠프']
      }
    }
  };

  // Default fallback for any non-mapped key 조합
  const defaultAiAdvice = {
    roadmap: [
      { step: 1, title: '전공 지식 강화', desc: '자신의 학과 전공 필수 과목 이론 정립 및 학점 관리' },
      { step: 2, title: '실무 프로젝트 협업', desc: '부트캠프 및 학과 융합 캡스톤 디자인 참여를 통한 포트폴리오 구축' },
      { step: 3, title: '자격증 및 어학 취득', desc: '정보처리기사 및 직무별 우대 기사급 자격증 취득 및 공인 영어 성적 마련' }
    ],
    certs: ['정보처리기사', '컴퓨터활용능력 1급'],
    companies: ['웹케시', '인성정보', '메가존클라우드'],
    bootcamps: ['K-Digital Training 부트캠프 통합과정']
  };

  // --- ELEMENT SELECTORS ---
  const navItems = document.querySelectorAll('.nav-item');
  const pageContainers = document.querySelectorAll('.page-container');
  const headerTitle = document.getElementById('header-title');
  const completenessPct = document.getElementById('completeness-pct');
  const completenessBar = document.getElementById('completeness-bar');
  
  // Checklist checkboxes
  const checkPortfolio = document.getElementById('check-portfolio');
  const checkResume = document.getElementById('check-resume');
  const textPortfolio = document.getElementById('text-portfolio');
  const textResume = document.getElementById('text-resume');

  // AI Coach elements
  const btnGenerateCoaching = document.getElementById('btn-generate-coaching');
  const coachMajor = document.getElementById('coach-major');
  const coachGrade = document.getElementById('coach-grade');
  const coachJob = document.getElementById('coach-job');
  const coachChatHistory = document.getElementById('coach-chat-history');
  const coachFollowupInput = document.getElementById('coach-followup-input');
  const btnSendFollowup = document.getElementById('btn-send-followup');

  // Resume & Portfolio elements
  const resumeDropzone = document.getElementById('resume-dropzone');
  const resumeFileInput = document.getElementById('resume-file-input');
  const uploadedResumeCard = document.getElementById('uploaded-resume-card');
  const resumeFilename = document.getElementById('resume-filename');
  const resumeFilesize = document.getElementById('resume-filesize');
  const btnDeleteResume = document.getElementById('btn-delete-resume');
  const skillInput = document.getElementById('skill-input');
  const btnAddSkill = document.getElementById('btn-add-skill');
  const skillsBadgeContainer = document.getElementById('skills-badge-container');
  
  // Project list elements
  const projName = document.getElementById('proj-name');
  const projDesc = document.getElementById('proj-desc');
  const projTech = document.getElementById('proj-tech');
  const projLink = document.getElementById('proj-link');
  const btnAddProject = document.getElementById('btn-add-project');
  const projectsList = document.getElementById('projects-list');

  // Company Matching elements
  const companyGrid = document.getElementById('company-grid');
  const filterPills = document.querySelectorAll('.filter-pill');
  
  // Modal elements
  const companyModal = document.getElementById('company-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalLogo = document.getElementById('modal-logo');
  const modalName = document.getElementById('modal-name');
  const modalJob = document.getElementById('modal-job');
  const modalScore = document.getElementById('modal-score');
  const modalDesc = document.getElementById('modal-desc');
  const modalSalary = document.getElementById('modal-salary');
  const modalReq = document.getElementById('modal-req');
  const modalApplyBtn = document.getElementById('modal-apply-btn');
  let selectedCompanyIdForApply = null;

  // Community elements
  const postInput = document.getElementById('post-input');
  const btnSubmitPost = document.getElementById('btn-submit-post');
  const communityFeed = document.getElementById('community-feed');
  const studyList = document.getElementById('study-list');

  // Notification elements
  const notifBtn = document.getElementById('notif-btn');

  // --- INITIALIZATION ---
  initViewNavigation();
  updateCompletenessUI();
  renderProjects();
  renderCompanies('all');
  renderCommunityFeed();
  renderStudyGroups();

  // Link any interactive click that switches pages
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.nav-trigger');
    if (trigger) {
      e.preventDefault();
      const target = trigger.dataset.target;
      switchView(target);
    }
  });

  // --- FUNCTIONS: NAVIGATION & LAYOUT ---
  function switchView(targetId) {
    // Authentication wall
    if (targetId !== 'portal-view' && !state.isLoggedIn) {
      state.intendedTarget = targetId;
      const authModal = document.getElementById('auth-modal');
      if (authModal) {
        authModal.classList.add('active');
      }
      return;
    }

    state.currentView = targetId;

    // Toggle portal-active class on body
    if (targetId === 'portal-view') {
      document.body.classList.add('portal-active');
    } else {
      document.body.classList.remove('portal-active');
    }

    // Update active nav menu
    navItems.forEach(item => {
      if (item.dataset.target === targetId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update active view container
    pageContainers.forEach(container => {
      if (container.id === targetId) {
        container.classList.add('active');
      } else {
        container.classList.remove('active');
      }
    });

    // Update Header Title
    let titleText = '대시보드';
    switch (targetId) {
      case 'portal-view': titleText = '부트캠프 홈 포털'; break;
      case 'dashboard': titleText = '커리어 대시보드'; break;
      case 'ai-coach': titleText = 'AI 커리어 코치 컨설팅'; break;
      case 'portfolio': titleText = '이력서 & 포트폴리오 관리'; break;
      case 'matching': titleText = '맞춤형 기업 매칭'; break;
      case 'community': titleText = '학생 소통 & 스터디 교류'; break;
    }
    if (headerTitle) {
      headerTitle.textContent = titleText;
    }
    
    // Smooth scroll to top of content
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initViewNavigation() {
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const target = item.dataset.target;
        switchView(target);
      });
    });
  }

  // --- FUNCTIONS: STATE & PROFILE COMPLETENESS ---
  function updateCompletenessUI() {
    // Check checklist flags
    state.userProfile.checklist.portfolio = state.userProfile.projects.length > 0;
    state.userProfile.checklist.resume = state.userProfile.resume !== null;

    let totalScore = 0;
    const items = Object.keys(state.userProfile.checklist);
    let completedCount = 0;

    items.forEach(item => {
      const isChecked = state.userProfile.checklist[item];
      if (isChecked) completedCount++;
    });

    totalScore = Math.round((completedCount / items.length) * 100);

    // Update UI elements
    completenessPct.textContent = `${totalScore}%`;
    completenessBar.style.width = `${totalScore}%`;

    // Sync checklist checkboxes
    toggleCheckboxUI(checkPortfolio, textPortfolio, state.userProfile.checklist.portfolio);
    toggleCheckboxUI(checkResume, textResume, state.userProfile.checklist.resume);
  }

  function toggleCheckboxUI(checkboxEl, textEl, isChecked) {
    if (!checkboxEl) return;
    if (isChecked) {
      checkboxEl.classList.add('checked');
      checkboxEl.innerHTML = '<i class="fa-solid fa-check"></i>';
      if (textEl) textEl.classList.add('checked');
    } else {
      checkboxEl.classList.remove('checked');
      checkboxEl.innerHTML = '';
      if (textEl) textEl.classList.remove('checked');
    }
  }

  // --- FUNCTIONS: RESUME & SKILLS ---
  if (resumeDropzone) {
    resumeDropzone.addEventListener('click', () => resumeFileInput.click());
    
    resumeDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      resumeDropzone.style.borderColor = 'var(--color-primary)';
      resumeDropzone.style.background = 'rgba(59, 130, 246, 0.05)';
    });

    resumeDropzone.addEventListener('dragleave', () => {
      resumeDropzone.style.borderColor = 'var(--border-color)';
      resumeDropzone.style.background = 'rgba(255, 255, 255, 0.01)';
    });

    resumeDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      resumeDropzone.style.borderColor = 'var(--border-color)';
      resumeDropzone.style.background = 'rgba(255, 255, 255, 0.01)';
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        handleResumeUpload(files[0]);
      }
    });

    resumeFileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleResumeUpload(e.target.files[0]);
      }
    });
  }

  function handleResumeUpload(file) {
    // Mock upload response
    state.userProfile.resume = {
      name: file.name,
      size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
    };

    // Show resume UI card
    resumeFilename.textContent = file.name;
    resumeFilesize.textContent = state.userProfile.resume.size;
    uploadedResumeCard.style.display = 'flex';
    resumeDropzone.style.display = 'none';

    // Recalculate match scores & completeness
    recalculateCompanyMatchScores();
    updateCompletenessUI();
    renderCompanies('all');
    
    // Quick notification
    showNotification('이력서 등록 완료', '이력서가 성공적으로 업로드되었습니다. 맞춤형 매칭 기업 정보가 갱신됩니다.');
  }

  if (btnDeleteResume) {
    btnDeleteResume.addEventListener('click', () => {
      state.userProfile.resume = null;
      uploadedResumeCard.style.display = 'none';
      resumeDropzone.style.display = 'flex';
      resumeFileInput.value = ''; // Reset input
      
      recalculateCompanyMatchScores();
      updateCompletenessUI();
      renderCompanies('all');
    });
  }

  // Skills tag functionality
  if (btnAddSkill) {
    btnAddSkill.addEventListener('click', () => {
      const value = skillInput.value.trim();
      if (value && !state.userProfile.skills.includes(value)) {
        state.userProfile.skills.push(value);
        renderSkillsBadges();
        skillInput.value = '';
        recalculateCompanyMatchScores();
        renderCompanies('all');
      }
    });

    skillInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        btnAddSkill.click();
      }
    });
  }

  function renderSkillsBadges() {
    skillsBadgeContainer.innerHTML = '';
    state.userProfile.skills.forEach(skill => {
      const badge = document.createElement('span');
      badge.className = 'tag-badge';
      badge.style.background = 'rgba(59, 130, 246, 0.1)';
      badge.style.borderColor = 'rgba(59, 130, 246, 0.3)';
      badge.style.color = 'var(--text-primary)';
      badge.style.display = 'inline-flex';
      badge.style.alignItems = 'center';
      badge.style.gap = '6px';
      badge.innerHTML = `${skill} <i class="fa-solid fa-xmark remove-skill" style="cursor:pointer; font-size:0.75rem; color:var(--text-muted);"></i>`;
      
      badge.querySelector('.remove-skill').addEventListener('click', () => {
        state.userProfile.skills = state.userProfile.skills.filter(s => s !== skill);
        renderSkillsBadges();
        recalculateCompanyMatchScores();
        renderCompanies('all');
      });

      skillsBadgeContainer.appendChild(badge);
    });
  }

  // --- FUNCTIONS: PORTFOLIO PROJECTS ---
  if (btnAddProject) {
    btnAddProject.addEventListener('click', () => {
      const name = projName.value.trim();
      const desc = projDesc.value.trim();
      const techVal = projTech.value.trim();
      const link = projLink.value.trim();

      if (!name || !desc) {
        alert('프로젝트 이름과 소개를 작성해 주세요.');
        return;
      }

      const tech = techVal ? techVal.split(',').map(t => t.trim()) : [];
      const newProj = {
        id: Date.now(),
        name,
        desc,
        tech,
        link: link || '#'
      };

      state.userProfile.projects.push(newProj);
      
      // Reset inputs
      projName.value = '';
      projDesc.value = '';
      projTech.value = '';
      projLink.value = '';

      renderProjects();
      updateCompletenessUI();
      
      // Auto add new tech to skills if not already exists
      tech.forEach(t => {
        if (!state.userProfile.skills.includes(t)) {
          state.userProfile.skills.push(t);
        }
      });
      renderSkillsBadges();
      recalculateCompanyMatchScores();
      renderCompanies('all');
      
      showNotification('프로젝트 등록 완료', `포트폴리오에 "${name}"이(가) 등록되었습니다.`);
    });
  }

  function renderProjects() {
    if (!projectsList) return;
    projectsList.innerHTML = '';
    
    state.userProfile.projects.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'project-card glass';
      
      const techBadges = proj.tech.map(t => `<span class="tag-badge">${t}</span>`).join('');
      const gitLink = proj.link !== '#' ? `<a href="${proj.link}" target="_blank" style="font-size:0.8rem; color:var(--color-primary); text-decoration:none; margin-top:4px; display:inline-block;"><i class="fa-brands fa-github"></i> GitHub 보기</a>` : '';

      card.innerHTML = `
        <div class="project-details">
          <span class="project-name">${proj.name}</span>
          <p style="font-size: 0.8rem; color: var(--text-secondary); margin: 4px 0 8px 0;">${proj.desc}</p>
          <div class="project-tags">${techBadges}</div>
          ${gitLink}
        </div>
        <button class="project-action-btn btn-delete-proj" data-id="${proj.id}" title="삭제"><i class="fa-solid fa-trash-can"></i></button>
      `;

      card.querySelector('.btn-delete-proj').addEventListener('click', () => {
        state.userProfile.projects = state.userProfile.projects.filter(p => p.id !== proj.id);
        renderProjects();
        updateCompletenessUI();
      });

      projectsList.appendChild(card);
    });
  }

  // --- FUNCTIONS: AI CAREER COACH ---
  if (btnGenerateCoaching) {
    btnGenerateCoaching.addEventListener('click', () => {
      const major = coachMajor.value;
      const grade = coachGrade.value;
      const job = coachJob.value;

      // Update state
      state.userProfile.major = major;
      state.userProfile.grade = grade;
      state.userProfile.targetJob = job;

      // Update user detail card on sidebar
      document.querySelector('.user-dept').textContent = major;
      
      // Empty chat history except first greet
      coachChatHistory.innerHTML = `
        <div class="chat-bubble ai">
          <div class="ai-avatar-badge">
            <i class="fa-solid fa-robot"></i> DYU AI 커리어 코치
          </div>
          안녕하세요, 김동양 학생! 🎓 <br>
          수료하신 부트캠프 이력과 학과, 희망 직무를 기반으로 맞춤형 채용 설계 및 준비 방향을 코칭해 드립니다. <br>
          왼쪽에서 학과와 관심 분야를 설정하고 <strong>[커리어 로드맵 생성]</strong> 버튼을 누르시면 종합 분석 리포트를 제공해 드립니다.
        </div>
      `;

      // 1. Add User Input bubble
      const userBubble = document.createElement('div');
      userBubble.className = 'chat-bubble user';
      userBubble.textContent = `소속: ${major} / 학년: ${grade} / 희망직무: ${job} 에 대한 최적의 커리어 로드맵을 알려주세요.`;
      coachChatHistory.appendChild(userBubble);
      scrollToChatBottom();

      // 2. Typing Indicator
      const loadingBubble = document.createElement('div');
      loadingBubble.className = 'chat-bubble ai';
      loadingBubble.innerHTML = `
        <div class="ai-avatar-badge"><i class="fa-solid fa-robot"></i> DYU AI 커리어 코치</div>
        <div class="typing-indicator"><span></span><span></span><span></span></div>
      `;
      coachChatHistory.appendChild(loadingBubble);
      scrollToChatBottom();

      // 3. Delayed AI Analysis Output
      setTimeout(() => {
        // Remove typing indicator
        coachChatHistory.removeChild(loadingBubble);

        // Fetch advice
        let advice = defaultAiAdvice;
        if (aiKnowledgeBase[major] && aiKnowledgeBase[major][job]) {
          advice = aiKnowledgeBase[major][job];
        }

        const aiBubble = document.createElement('div');
        aiBubble.className = 'chat-bubble ai';
        aiBubble.style.width = '100%';
        aiBubble.style.maxWidth = '100%';

        // Generate dynamic HTML
        let roadmapHTML = '';
        advice.roadmap.forEach(r => {
          roadmapHTML += `
            <div class="ai-roadmap-step">
              <div class="step-num">${r.step}</div>
              <div>
                <strong style="color:var(--text-primary); font-size:0.9rem;">${r.title}</strong>
                <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:2px;">${r.desc}</p>
              </div>
            </div>
          `;
        });

        let certHTML = advice.certs.map(c => `<span class="tag-badge" style="border-color:var(--color-primary); color:var(--color-primary); margin-right:6px;">${c}</span>`).join('');
        let compHTML = advice.companies.map(c => `<span class="tag-badge" style="border-color:var(--color-success); color:var(--color-success); margin-right:6px;">${c}</span>`).join('');
        let bcHTML = advice.bootcamps.map(b => `<li style="font-size:0.85rem; color:var(--text-secondary); margin-left:14px; margin-top:4px;">${b}</li>`).join('');

        aiBubble.innerHTML = `
          <div class="ai-avatar-badge">
            <i class="fa-solid fa-robot"></i> DYU AI 커리어 코치
          </div>
          <p style="font-weight:600; margin-bottom: 12px;">📊 김동양 학생을 위한 맞춤형 커리어 분석 리포트</p>
          
          <div class="ai-report-box">
            <div class="ai-report-section">
              <div class="ai-report-title"><i class="fa-solid fa-route"></i> 추천 직무 로드맵 단계</div>
              <div class="ai-report-body">${roadmapHTML}</div>
            </div>
            
            <div class="ai-report-section">
              <div class="ai-report-title"><i class="fa-solid fa-id-card"></i> 필수 및 우대 추천 자격증</div>
              <div class="ai-report-body" style="margin-top:6px;">${certHTML}</div>
            </div>

            <div class="ai-report-section">
              <div class="ai-report-title"><i class="fa-solid fa-building"></i> 최적 추천 연계 기업</div>
              <div class="ai-report-body" style="margin-top:6px;">
                ${compHTML}
                <p style="font-size:0.75rem; color:var(--text-muted); margin-top:6px;">* 해당 기업들의 맞춤 채용 공고가 '기업 매칭 지원' 탭에 활성화되었습니다.</p>
              </div>
            </div>

            <div class="ai-report-section">
              <div class="ai-report-title"><i class="fa-solid fa-graduation-cap"></i> 연계 추천 부트캠프 과정</div>
              <div class="ai-report-body" style="margin-top:6px;">
                <ul style="list-style-type: disc;">${bcHTML}</ul>
              </div>
            </div>
          </div>

          <p style="margin-top:16px; font-size:0.85rem; border-top:1px solid var(--border-color); padding-top:12px; color:var(--text-muted);">
            추가로 궁금한 점이 있으시다면 아래 채팅창에 질문해 주세요! (예: "SQLD 준비 전략은?", "추천 기업 지원 방법은?")
          </p>
        `;

        coachChatHistory.appendChild(aiBubble);
        scrollToChatBottom();

        // Enable follow-up inputs
        coachFollowupInput.removeAttribute('disabled');
        btnSendFollowup.removeAttribute('disabled');

        // Dynamically boost company matching scores in our database
        boostTargetCompanies(advice.companies);
        renderCompanies('all');

      }, 1500);
    });
  }

  function scrollToChatBottom() {
    coachChatHistory.scrollTop = coachChatHistory.scrollHeight;
  }

  function boostTargetCompanies(recommendedNames) {
    state.companies.forEach(company => {
      // If company name contains any of the recommended names
      const match = recommendedNames.some(name => company.name.includes(name));
      if (match) {
        company.baseScore = Math.min(company.baseScore + 10, 99); // Max 99
      }
    });
  }

  // Follow up chat responses simulator
  if (btnSendFollowup) {
    btnSendFollowup.addEventListener('click', handleFollowupSubmit);
    coachFollowupInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleFollowupSubmit();
      }
    });
  }

  function handleFollowupSubmit() {
    const text = coachFollowupInput.value.trim();
    if (!text) return;

    coachFollowupInput.value = '';

    // Append User Bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.textContent = text;
    coachChatHistory.appendChild(userBubble);
    scrollToChatBottom();

    // Typing loading
    const loadingBubble = document.createElement('div');
    loadingBubble.className = 'chat-bubble ai';
    loadingBubble.innerHTML = `
      <div class="ai-avatar-badge"><i class="fa-solid fa-robot"></i> DYU AI 커리어 코치</div>
      <div class="typing-indicator"><span></span><span></span><span></span></div>
    `;
    coachChatHistory.appendChild(loadingBubble);
    scrollToChatBottom();

    setTimeout(() => {
      coachChatHistory.removeChild(loadingBubble);

      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble ai';
      
      let answer = '';
      if (text.includes('자격증') || text.includes('기사') || text.includes('SQLD')) {
        answer = `💡 <strong>핵심 자격증 대비 전략 안내</strong><br><br>
        1. <strong>정보처리기사</strong>: 3학년 말 또는 4학년 초 취득을 추천합니다. 필기는 기출 5개년 반복, 실기는 프로그래밍 코딩 문제(C, Java, Python) 및 SQL 쿼리 작성 문제 배점이 높으므로 집중 공략해야 합니다.<br>
        2. <strong>SQLD</strong>: 부트캠프 데이터베이스 실무 과정 학습 내용과 80% 이상 겹칩니다. 노랑이(공식 문제집) 2회독 및 요약집 위주로 2주 정도 몰입하시면 무난히 취득 가능합니다.<br>
        3. <strong>AWS 클라우드</strong>: Cloud Practitioner는 기본 개념 위주이며 1주 이내 취득 가능합니다. 백엔드/인프라 희망자는 SAA(Solutions Architect Associate) 등급 취득이 서류 매칭에 결정적입니다.`;
      } else if (text.includes('회사') || text.includes('기업') || text.includes('매칭') || text.includes('지원')) {
        answer = `🏢 <strong>추천 연계 기업 지원 안내</strong><br><br>
        김동양 학생의 스택과 매칭률이 높은 <strong>웹케시</strong> 및 <strong>메가존클라우드</strong>를 강력 추천합니다.<br>
        현재 '이력서 & 포트폴리오' 메뉴에서 대표 포트폴리오와 이력서를 80% 이상 작성한 후, '기업 매칭 지원' 메뉴에서 해당 기업을 클릭하면 즉시 기업 채용팀으로 연계 지원이 접수됩니다.<br>
        지원 즉시 교내 취업지원센터 컨설턴트분께 알림이 전송되어 자소서 정밀 첨삭도 연계 처리됩니다.`;
      } else {
        answer = `🤖 <strong>커리어 서포트 코칭 답변</strong><br><br>
        질문하신 "${text}"에 대해 알려드립니다. <br>
        현재 김동양 학생은 컴퓨터소프트웨어공학과 3학년에 재학 중이며, 부트캠프를 통해 풀스택 프로젝트 개발 능력을 구축하였습니다. <br>
        이를 이력서에 작성할 때는 '학부 이론'뿐만 아니라 '부트캠프 프로젝트 협업 시 발생한 문제 해결 사례(예: API 병목 개선, 클라우드 서버 무중단 배포 등)'를 구체적인 수치와 함께 서술하는 것이 중요합니다. 추가적인 기술 면접 준비 팁이 필요하시다면 언제든지 편하게 질문해주세요!`;
      }

      aiBubble.innerHTML = `
        <div class="ai-avatar-badge"><i class="fa-solid fa-robot"></i> DYU AI 커리어 코치</div>
        ${answer}
      `;
      coachChatHistory.appendChild(aiBubble);
      scrollToChatBottom();
    }, 1200);
  }

  // --- FUNCTIONS: COMPANY MATCHING ---
  function recalculateCompanyMatchScores() {
    state.companies.forEach(company => {
      let matchCount = 0;
      const matched = [];

      company.skills.forEach(skill => {
        if (state.userProfile.skills.map(s => s.toLowerCase()).includes(skill.toLowerCase())) {
          matchCount++;
          matched.push(skill);
        }
      });

      // Resume uploaded gives extra 8% match boost
      const resumeBoost = state.userProfile.resume ? 8 : 0;
      const skillScore = company.skills.length > 0 ? Math.round((matchCount / company.skills.length) * 60) : 30;
      
      company.matchSkills = matched;
      company.baseScore = Math.min(40 + skillScore + resumeBoost, 99);
    });
  }

  function renderCompanies(filter = 'all') {
    if (!companyGrid) return;
    companyGrid.innerHTML = '';

    // Sort by match score descending
    let list = [...state.companies].sort((a, b) => b.baseScore - a.baseScore);

    if (filter === 'matching') {
      list = list.filter(c => c.baseScore >= 80);
    } else if (filter === 'web') {
      list = list.filter(c => c.category === 'web');
    } else if (filter === 'cloud') {
      list = list.filter(c => c.category === 'cloud');
    }

    list.forEach(c => {
      const card = document.createElement('div');
      card.className = `company-card glass glass-interactive`;
      card.dataset.id = c.id;

      const skillsHTML = c.skills.map(s => {
        const isMatched = c.matchSkills.includes(s);
        const style = isMatched ? 'background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: var(--color-success); font-weight:600;' : '';
        return `<span class="tag-badge" style="${style}">${s}</span>`;
      }).join('');

      const applyButtonHTML = c.applied 
        ? `<button class="apply-btn applied" disabled><i class="fa-solid fa-circle-check"></i> 지원 완료</button>`
        : `<button class="apply-btn btn-apply-now" data-id="${c.id}">지원하기</button>`;

      card.innerHTML = `
        <div class="company-header">
          <div class="company-identity">
            <div class="company-logo">${c.name[0]}</div>
            <div class="company-details">
              <h3>${c.name}</h3>
              <p>${c.job}</p>
            </div>
          </div>
          <div class="match-score">
            <span class="score-badge">${c.baseScore}% 일치</span>
            <span class="score-label">스택 매칭도</span>
          </div>
        </div>
        <p class="company-body">${c.desc}</p>
        <div class="required-skills">${skillsHTML}</div>
        <div class="company-footer">
          <span class="salary-info"><i class="fa-solid fa-money-bill-wave" style="margin-right:4px;"></i> ${c.salary}</span>
          ${applyButtonHTML}
        </div>
      `;

      // Apply button click
      card.querySelector('.apply-btn').addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent opening modal
        if (!c.applied) {
          submitApplication(c.id);
        }
      });

      // Entire card click opens Modal detail
      card.addEventListener('click', () => {
        openCompanyModal(c);
      });

      companyGrid.appendChild(card);
    });
  }

  // Filter Pills setup
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCompanies(pill.dataset.filter);
    });
  });

  // Modal actions
  function openCompanyModal(company) {
    selectedCompanyIdForApply = company.id;
    modalLogo.textContent = company.name[0];
    modalName.textContent = company.name;
    modalJob.textContent = company.job;
    modalScore.textContent = `${company.baseScore}% 일치`;
    modalDesc.textContent = company.desc;
    modalSalary.textContent = `${company.salary} | ${company.location}`;
    modalReq.textContent = company.skills.join(', ');

    if (company.applied) {
      modalApplyBtn.textContent = '이미 지원 완료된 기업입니다';
      modalApplyBtn.className = 'btn-primary applied';
      modalApplyBtn.style.background = 'rgba(16, 185, 129, 0.1)';
      modalApplyBtn.style.color = 'var(--color-success)';
      modalApplyBtn.style.borderColor = 'rgba(16, 185, 129, 0.3)';
      modalApplyBtn.setAttribute('disabled', 'true');
    } else {
      modalApplyBtn.textContent = '이력서 전송 및 지원하기';
      modalApplyBtn.className = 'btn-primary';
      modalApplyBtn.style.background = ''; // reset to CSS default
      modalApplyBtn.style.color = '';
      modalApplyBtn.style.borderColor = '';
      modalApplyBtn.removeAttribute('disabled');
    }

    companyModal.style.display = 'flex';
  }

  if (btnCloseModal) {
    btnCloseModal.addEventListener('click', () => {
      companyModal.style.display = 'none';
    });
    
    companyModal.addEventListener('click', (e) => {
      if (e.target === companyModal) {
        companyModal.style.display = 'none';
      }
    });
  }

  if (modalApplyBtn) {
    modalApplyBtn.addEventListener('click', () => {
      if (selectedCompanyIdForApply) {
        submitApplication(selectedCompanyIdForApply);
        companyModal.style.display = 'none';
      }
    });
  }

  function submitApplication(companyId) {
    // Check if resume exists
    if (!state.userProfile.resume) {
      alert('이력서 파일이 등록되지 않았습니다! [이력서 & 포트폴리오] 탭에서 이력서를 먼저 업로드해주세요.');
      switchView('portfolio');
      return;
    }

    const company = state.companies.find(c => c.id === companyId);
    if (company) {
      company.applied = true;
      renderCompanies(document.querySelector('.filter-pill.active').dataset.filter);
      
      // Dynamic Notification
      showNotification('기업 매칭 지원 완료', `"${company.name}"의 "${company.job}" 직무에 지원서가 전송되었습니다. 교내 취업지원센터 컨설팅 요청이 자동 접수되었습니다.`);
      
      // Trigger a mock callback after 3 seconds: Recruiter view check!
      setTimeout(() => {
        showNotification('채용 담당자 열람', `[열람 알림] ${company.name} 인사담당자가 김동양님의 포트폴리오를 열람하였습니다. 면접 연락 대기 중.`);
      }, 5000);
    }
  }

  // --- FUNCTIONS: COMMUNITY & STUDY ---
  if (btnSubmitPost) {
    btnSubmitPost.addEventListener('click', () => {
      const content = postInput.value.trim();
      if (!content) return;

      const newPost = {
        id: Date.now(),
        author: state.userProfile.name,
        dept: `${state.userProfile.major} (${state.userProfile.grade})`,
        content,
        time: '방금 전',
        likes: 0,
        liked: false,
        comments: 0
      };

      state.posts.unshift(newPost);
      postInput.value = '';
      renderCommunityFeed();
      
      showNotification('게시글 등록 성공', '학생 소통 광장에 게시글이 성공적으로 등록되었습니다.');
    });
  }

  function renderCommunityFeed() {
    if (communityFeed) {
      communityFeed.innerHTML = '';
      state.posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'feed-post glass';
        
        const likeClass = post.liked ? 'liked' : '';
        const heartIcon = post.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart';

        postCard.innerHTML = `
          <div class="post-header">
            <div class="post-author">
              <div class="user-avatar" style="background: linear-gradient(135deg, var(--color-primary), var(--color-accent));">${post.author[0]}</div>
              <div class="author-meta">
                <span class="author-name">${post.author}</span>
                <span class="author-badge">${post.dept}</span>
              </div>
            </div>
            <span class="post-time">${post.time}</span>
          </div>
          <div class="post-content">
            ${post.content.replace(/\n/g, '<br>')}
          </div>
          <div class="post-actions">
            <button class="post-action btn-like ${likeClass}" data-id="${post.id}">
              <i class="${heartIcon}"></i> 좋아요 (${post.likes})
            </button>
            <button class="post-action btn-comment" data-id="${post.id}">
              <i class="fa-regular fa-comment"></i> 댓글 (${post.comments})
            </button>
          </div>
        `;

        // Like click
        postCard.querySelector('.btn-like').addEventListener('click', () => {
          post.liked = !post.liked;
          if (post.liked) {
            post.likes++;
          } else {
            post.likes--;
          }
          renderCommunityFeed();
        });

        // Comment click (simple alert mock)
        postCard.querySelector('.btn-comment').addEventListener('click', () => {
          const commentText = prompt('댓글 내용을 작성해주세요:');
          if (commentText && commentText.trim()) {
            post.comments++;
            renderCommunityFeed();
          }
        });

        communityFeed.appendChild(postCard);
      });
    }

    // Render portal view peer feed preview (top 3 posts)
    const portalPeerFeed = document.getElementById('portal-peer-feed');
    if (portalPeerFeed) {
      portalPeerFeed.innerHTML = '';
      state.posts.slice(0, 3).forEach(post => {
        const feedCard = document.createElement('div');
        feedCard.className = 'portal-feed-card glass';
        feedCard.innerHTML = `
          <div class="portal-feed-header">
            <div style="display:flex; align-items:center; gap:8px;">
              <div class="user-avatar" style="width:24px; height:24px; font-size:0.75rem; background: linear-gradient(135deg, var(--color-primary), var(--color-accent));">${post.author[0]}</div>
              <span class="portal-feed-author">${post.author}</span>
              <span class="portal-feed-dept" style="font-size:0.7rem; color:var(--text-muted);">${post.dept.split(' ')[0]}</span>
            </div>
            <span class="portal-feed-time" style="font-size:0.7rem; color:var(--text-muted);">${post.time}</span>
          </div>
          <p class="portal-feed-text" style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4; margin-top:8px; white-space:pre-line;">${post.content.length > 90 ? post.content.substring(0, 90) + '...' : post.content}</p>
          <div class="portal-feed-stats" style="margin-top:8px; font-size:0.75rem; color:var(--text-muted); display:flex; gap:12px;">
            <span><i class="fa-solid fa-heart" style="color:var(--color-danger); margin-right:4px;"></i> ${post.likes}</span>
            <span><i class="fa-regular fa-comment" style="margin-right:4px;"></i> ${post.comments}</span>
          </div>
        `;
        portalPeerFeed.appendChild(feedCard);
      });
    }
  }

  function renderStudyGroups() {
    if (!studyList) return;
    studyList.innerHTML = '';

    state.studyGroups.forEach(study => {
      const item = document.createElement('div');
      item.className = 'study-item glass';

      const btnHTML = study.joined 
        ? `<button class="join-study-btn joined" disabled><i class="fa-solid fa-circle-check"></i> 신청 완료</button>`
        : `<button class="join-study-btn btn-join-study" data-id="${study.id}">가입 신청</button>`;

      item.innerHTML = `
        <div class="study-info">
          <span class="study-title">${study.title}</span>
          <span class="study-members"><i class="fa-solid fa-user-group" style="margin-right:4px;"></i> 현재 구성원: ${study.members}</span>
        </div>
        ${btnHTML}
      `;

      // Join button action
      if (!study.joined) {
        item.querySelector('.btn-join-study').addEventListener('click', () => {
          study.joined = true;
          // Modify member count mock
          const current = parseInt(study.members.split('/')[0]);
          const max = study.members.split('/')[1];
          study.members = `${current + 1}/${max}`;
          
          renderStudyGroups();
          showNotification('스터디 가입 신청 완료', `"${study.title}" 스터디의 개설자에게 알림이 전송되었습니다.`);
        });
      }

      studyList.appendChild(item);
    });
  }

  // --- SYSTEM NOTIFICATIONS MANAGER ---
  function showNotification(title, message) {
    // Dynamically spawn a web notification banner at bottom-right
    const banner = document.createElement('div');
    banner.style.position = 'fixed';
    banner.style.bottom = '24px';
    banner.style.right = '24px';
    banner.style.zIndex = '1000';
    banner.style.width = '360px';
    banner.style.padding = '18px';
    banner.className = 'glass';
    banner.style.background = 'rgba(15, 23, 42, 0.9)';
    banner.style.borderLeft = '4px solid var(--color-primary)';
    banner.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
    banner.style.display = 'flex';
    banner.style.gap = '14px';
    banner.style.alignItems = 'flex-start';
    banner.style.animation = 'slideIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';

    banner.innerHTML = `
      <div style="width:28px; height:28px; border-radius:50%; background:var(--color-primary-glow); display:flex; align-items:center; justify-content:center; color:var(--color-primary); flex-shrink:0;">
        <i class="fa-solid fa-bell" style="font-size:0.9rem;"></i>
      </div>
      <div style="flex-grow:1;">
        <h4 style="font-size:0.9rem; font-weight:600; margin-bottom:4px; font-family:var(--font-display);">${title}</h4>
        <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">${message}</p>
      </div>
    `;

    // Inject slideIn animation
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(styleEl);
    document.body.appendChild(banner);

    // Auto dismiss
    setTimeout(() => {
      banner.style.animation = 'fadeIn 0.3s reverse ease-out forwards';
      setTimeout(() => {
        if (banner.parentNode) {
          banner.parentNode.removeChild(banner);
        }
      }, 300);
    }, 4500);
  }

  // Bell icon click notification mock helper
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      // Hide notification red dot
      const dot = notifBtn.querySelector('.notification-dot');
      if (dot) dot.style.display = 'none';

      showNotification(
        '시스템 공지사항',
        '동양미래대 공동훈련센터: 2026년 하반기 채용 연계형 인턴 매칭 파트너십 기업 12개사가 새롭게 등록되었습니다.'
      );
    });
  }

  // --- Floating ScrollSpy Navigation Logic ---
  const scrollDots = document.querySelectorAll('.scroll-dot');
  const portalSections = [
    document.getElementById('portal-hero'),
    document.getElementById('curriculum-section'),
    document.getElementById('facilities-section'),
    document.getElementById('schedule-section'),
    document.getElementById('community-section'),
    document.getElementById('matching-section')
  ];

  // Smooth scroll to target on click
  scrollDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = dot.getAttribute('data-target');
      const targetElem = document.getElementById(targetId);
      if (targetElem) {
        const headerOffset = 80;
        const elementPosition = targetElem.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Track active section and update dot styling
  window.addEventListener('scroll', () => {
    if (state.currentView !== 'portal-view') return;
    
    let currentSectionId = 'portal-hero';
    const scrollPosition = window.scrollY + 120; // top offset padding

    portalSections.forEach(section => {
      if (section) {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentSectionId = section.id;
        }
      }
    });

    scrollDots.forEach(dot => {
      if (dot.getAttribute('data-target') === currentSectionId) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  });

  // --- Daily 1-Minute Quiz & Streak Interactive Logic ---
  const quizOptBtns = document.querySelectorAll('.quiz-opt-btn');
  const quizExplanation = document.querySelector('.quiz-explanation');
  const missionQuizStatus = document.getElementById('mission-quiz-status');
  const todayDotCircle = document.getElementById('today-dot-circle');
  const streakCounter = document.getElementById('streak-counter');

  quizOptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isCorrect = btn.getAttribute('data-correct') === 'true';
      
      // Highlight selections
      quizOptBtns.forEach(b => {
        b.disabled = true; // Disable further clicking
        if (b.getAttribute('data-correct') === 'true') {
          b.style.background = 'rgba(16, 185, 129, 0.15)';
          b.style.borderColor = 'var(--color-success)';
          b.style.color = 'var(--color-success)';
        }
      });

      if (!isCorrect) {
        btn.style.background = 'rgba(239, 68, 68, 0.15)';
        btn.style.borderColor = 'var(--color-danger)';
        btn.style.color = 'var(--color-danger)';
      }

      // Show explanation
      if (quizExplanation) {
        quizExplanation.style.display = 'block';
      }

      // Mark quiz mission as completed
      if (missionQuizStatus) {
        missionQuizStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> 완료';
        missionQuizStatus.style.color = 'var(--color-success)';
      }

      // Complete today's streak dot
      if (todayDotCircle) {
        todayDotCircle.style.background = 'var(--color-primary)';
        todayDotCircle.style.borderStyle = 'solid';
        todayDotCircle.style.color = 'white';
        todayDotCircle.innerHTML = '<i class="fa-solid fa-check"></i>';
      }

      // Increment streak text
      if (streakCounter) {
        streakCounter.innerHTML = '<i class="fa-solid fa-fire" style="margin-right:4px;"></i> 4일 연속 출석 중!';
        streakCounter.style.color = '#ef4444'; // Make flame red hot!
      }

      // Show reward notification
      showNotification('출석 보너스 활성화!', '오늘의 1분 퀴즈 완료! 연속 출석 4일 달성 🔥');
    });
  });

  // --- AUTHENTICATION INTERACTIVE SYSTEM ---
  const authModal = document.getElementById('auth-modal');
  const btnCloseAuthModal = document.getElementById('btn-close-auth-modal');
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  
  const portalLoginBtn = document.getElementById('portal-login-btn');
  const portalLogoutBtn = document.getElementById('portal-logout-btn');
  const userProfileMenu = document.getElementById('user-profile-menu');
  const loggedUserName = document.getElementById('logged-user-name');

  // Update header/sidebar/dashboard elements with logged-in user details
  function updateAuthUI() {
    if (state.isLoggedIn && state.loggedUser) {
      if (userProfileMenu) userProfileMenu.style.display = 'flex';
      if (loggedUserName) loggedUserName.textContent = state.loggedUser.name;
      if (portalLoginBtn) portalLoginBtn.style.display = 'none';

      // Update sidebar username/major
      const sidebarName = document.querySelector('.user-info .user-name');
      const sidebarMajor = document.querySelector('.user-info .user-major');
      if (sidebarName) sidebarName.textContent = state.loggedUser.name;
      if (sidebarMajor) sidebarMajor.textContent = state.loggedUser.major;

      // Update academic and AI Coach major/grade/job selectors
      if (coachMajor) coachMajor.value = state.loggedUser.major;
      if (coachGrade) coachGrade.value = state.loggedUser.grade;
      if (coachJob) coachJob.value = state.loggedUser.targetJob;

      // Re-trigger completeness assessment to sync new user profile checklist
      updateCompletenessUI();
    } else {
      if (userProfileMenu) userProfileMenu.style.display = 'none';
      if (portalLoginBtn) portalLoginBtn.style.display = 'inline-block';

      // Reset sidebar user details to default
      const sidebarName = document.querySelector('.user-info .user-name');
      const sidebarMajor = document.querySelector('.user-info .user-major');
      if (sidebarName) sidebarName.textContent = '김동양';
      if (sidebarMajor) sidebarMajor.textContent = '컴퓨터소프트웨어공학과';
    }
  }

  // Check LocalStorage for existing session on page load
  const cachedUser = localStorage.getItem('dyu_logged_user');
  if (cachedUser) {
    state.isLoggedIn = true;
    state.loggedUser = JSON.parse(cachedUser);
    
    // Sync state.userProfile with the loaded user details
    state.userProfile.name = state.loggedUser.name;
    state.userProfile.major = state.loggedUser.major;
    state.userProfile.grade = state.loggedUser.grade;
    state.userProfile.targetJob = state.loggedUser.targetJob;

    updateAuthUI();
  }

  // Open modal manually
  if (portalLoginBtn) {
    portalLoginBtn.addEventListener('click', () => {
      state.intendedTarget = 'dashboard';
      if (authModal) authModal.classList.add('active');
    });
  }

  // Close modal
  if (btnCloseAuthModal) {
    btnCloseAuthModal.addEventListener('click', () => {
      if (authModal) authModal.classList.remove('active');
    });
  }

  // Tab switching
  if (tabLogin && tabSignup) {
    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabSignup.classList.remove('active');
      tabLogin.style.borderBottom = '2px solid var(--color-primary)';
      tabLogin.style.color = 'var(--text-primary)';
      tabSignup.style.borderBottom = '2px solid transparent';
      tabSignup.style.color = 'var(--text-muted)';
      loginForm.style.display = 'flex';
      signupForm.style.display = 'none';
    });

    tabSignup.addEventListener('click', () => {
      tabSignup.classList.add('active');
      tabLogin.classList.remove('active');
      tabSignup.style.borderBottom = '2px solid var(--color-primary)';
      tabSignup.style.color = 'var(--text-primary)';
      tabLogin.style.borderBottom = '2px solid transparent';
      tabLogin.style.color = 'var(--text-muted)';
      signupForm.style.display = 'flex';
      loginForm.style.display = 'none';
    });
  }

  // Login Form Submission
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const errorMsg = document.getElementById('login-error-msg');

      const user = state.users.find(u => u.email === email && u.password === password);
      if (user) {
        // Success
        state.isLoggedIn = true;
        state.loggedUser = user;
        localStorage.setItem('dyu_logged_user', JSON.stringify(user));

        // Sync local profile state
        state.userProfile.name = user.name;
        state.userProfile.major = user.major;
        state.userProfile.grade = user.grade;
        state.userProfile.targetJob = user.targetJob;

        if (errorMsg) errorMsg.style.display = 'none';
        
        updateAuthUI();
        
        if (authModal) authModal.classList.remove('active');
        
        // Show success notification
        showNotification('로그인 성공', `${user.name}님, 환영합니다!`);
        
        // Switch to the target view
        switchView(state.intendedTarget || 'dashboard');
      } else {
        if (errorMsg) {
          errorMsg.textContent = '이메일 또는 비밀번호가 올바르지 않습니다.';
          errorMsg.style.display = 'block';
        }
      }
    });
  }

  // Signup Form Submission
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const major = document.getElementById('signup-major').value;
      const grade = document.getElementById('signup-grade').value;
      const targetJob = document.getElementById('signup-job').value;
      const errorMsg = document.getElementById('signup-error-msg');

      // Check if email already registered
      if (state.users.some(u => u.email === email)) {
        if (errorMsg) {
          errorMsg.textContent = '이미 등록된 이메일 주소입니다.';
          errorMsg.style.display = 'block';
        }
        return;
      }

      // Add new user
      const newUser = { name, email, password, major, grade, targetJob };
      state.users.push(newUser);
      localStorage.setItem('dyu_users', JSON.stringify(state.users));

      if (errorMsg) errorMsg.style.display = 'none';

      // Auto login after signup
      state.isLoggedIn = true;
      state.loggedUser = newUser;
      localStorage.setItem('dyu_logged_user', JSON.stringify(newUser));

      // Sync local profile state
      state.userProfile.name = newUser.name;
      state.userProfile.major = newUser.major;
      state.userProfile.grade = newUser.grade;
      state.userProfile.targetJob = newUser.targetJob;

      updateAuthUI();

      if (authModal) authModal.classList.remove('active');

      // Clear input fields
      signupForm.reset();

      // Show welcome notification
      showNotification('회원가입 완료', `회원가입이 완료되었습니다. ${name}님 환영합니다!`);

      // Switch to dashboard
      switchView(state.intendedTarget || 'dashboard');
    });
  }

  // Logout Handling
  if (portalLogoutBtn) {
    portalLogoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      state.isLoggedIn = false;
      state.loggedUser = null;
      localStorage.removeItem('dyu_logged_user');

      updateAuthUI();

      // Clear forms
      if (loginForm) loginForm.reset();
      
      // Navigate back to portal home
      switchView('portal-view');
      
      showNotification('로그아웃 완료', '성공적으로 로그아웃되었습니다.');
    });
  }
});
