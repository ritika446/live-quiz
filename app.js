// QuestMaster - Interactive Quiz Application Logic

// ==========================================
// 1. QUESTION DATABASE
// ==========================================
const QUESTIONS = {
    dsa: [
        {
            id: 'd1',
            question: "Which data structure operates on a Last In First Out (LIFO) basis?",
            options: [
                "Stack",
                "Queue",
                "Array",
                "Linked List"
            ],
            answer: 0,
            explanation: "A Stack is a LIFO (Last In First Out) structure where the last element inserted is the first one to be removed."
        },
        {
            id: 'd2',
            question: "What is the worst-case time complexity of searching in a balanced Binary Search Tree (BST)?",
            options: [
                "O(log n)",
                "O(n)",
                "O(1)",
                "O(n log n)"
            ],
            answer: 0,
            explanation: "In a balanced BST, the height is logarithmic. Searching splits the tree at each node, giving a worst-case time complexity of O(log n)."
        },
        {
            id: 'd3',
            question: "Which sorting algorithm is stable and has a guaranteed worst-case time complexity of O(n log n)?",
            options: [
                "Merge Sort",
                "Quick Sort",
                "Bubble Sort",
                "Selection Sort"
            ],
            answer: 0,
            explanation: "Merge Sort uses a divide-and-conquer strategy, is stable, and guarantees O(n log n) time complexity in all cases (best, average, and worst)."
        },
        {
            id: 'd4',
            question: "Which graph traversal algorithm uses a Queue data structure to explore vertices?",
            options: [
                "Breadth-First Search (BFS)",
                "Depth-First Search (DFS)",
                "Dijkstra's Algorithm",
                "Kruskal's Algorithm"
            ],
            answer: 0,
            explanation: "Breadth-First Search (BFS) uses a FIFO Queue to traverse neighbors layer-by-layer. DFS uses a Stack (or recursion)."
        },
        {
            id: 'd5',
            question: "What is the most efficient data structure combination to implement an LRU Cache with O(1) lookups and updates?",
            options: [
                "Hash Table + Doubly Linked List",
                "Binary Search Tree + Queue",
                "Min-Heap + Array",
                "Stack + Singly Linked List"
            ],
            answer: 0,
            explanation: "A Hash Table provides O(1) key lookups, while a Doubly Linked List allows O(1) updates (insertions and deletions of nodes) representing page recency."
        },
        {
            id: 'd6',
            question: "Which algorithmic technique solves complex problems by breaking them into overlapping subproblems and storing their results?",
            options: [
                "Dynamic Programming",
                "Greedy Method",
                "Divide and Conquer",
                "Backtracking"
            ],
            answer: 0,
            explanation: "Dynamic Programming (DP) optimizes computation by storing solutions to overlapping subproblems (using memoization or tabulation) to prevent recalculation."
        }
    ],
    os: [
        {
            id: 'o1',
            question: "What is the condition where processes are blocked because each holds a resource while waiting for another?",
            options: [
                "Deadlock",
                "Starvation",
                "Race Condition",
                "Mutual Exclusion"
            ],
            answer: 0,
            explanation: "A Deadlock occurs when circular wait requirements are met, and none of the processes can release resources to let others proceed."
        },
        {
            id: 'o2',
            question: "Which CPU scheduling algorithm can suffer from the 'convoy effect'?",
            options: [
                "First-Come, First-Served (FCFS)",
                "Round Robin (RR)",
                "Shortest Job First (SJF)",
                "Priority Scheduling"
            ],
            answer: 0,
            explanation: "Under FCFS scheduling, short processes may experience long wait times if they are queued behind a single long execution task (the convoy effect)."
        },
        {
            id: 'o3',
            question: "What is the primary function of Virtual Memory in modern operating systems?",
            options: [
                "To run programs larger than physical memory",
                "To increase physical CPU speed",
                "To encrypt files on disk",
                "To cache database queries"
            ],
            answer: 0,
            explanation: "Virtual Memory maps logical addresses to physical space, allowing processes to execute even if they exceed physical RAM size."
        },
        {
            id: 'o4',
            question: "What term describes saving the state of a CPU process and loading another?",
            options: [
                "Context Switch",
                "Paging",
                "Interrupt Handling",
                "System Call"
            ],
            answer: 0,
            explanation: "A Context Switch is the process of storing a task's state in its Process Control Block (PCB) so it can be resumed later, allowing multitasking."
        },
        {
            id: 'o5',
            question: "Which page replacement policy swaps out the memory page that has not been accessed for the longest time?",
            options: [
                "Least Recently Used (LRU)",
                "First-In, First-Out (FIFO)",
                "Optimal Page Replacement",
                "Least Frequently Used (LFU)"
            ],
            answer: 0,
            explanation: "LRU tracks access times and targets the page that has remained idle for the longest duration, utilizing temporal locality."
        },
        {
            id: 'o6',
            question: "Which synchronization primitive prevents multiple threads from accessing a critical section at the same time?",
            options: [
                "Mutex",
                "Semaphore",
                "Spinlock",
                "Monitor"
            ],
            answer: 0,
            explanation: "A Mutex (Mutual Exclusion) is a binary locking mechanism that ensures only one thread executes a critical section at a time."
        }
    ],
    dbms: [
        {
            id: 'm1',
            question: "In database transaction management, what does the acronym 'ACID' represent?",
            options: [
                "Atomicity, Consistency, Isolation, Durability",
                "Access, Concurrency, Indexing, Distribution",
                "Aggregation, Connection, Integrity, Development",
                "Availability, Coherence, Interface, Dependency"
            ],
            answer: 0,
            explanation: "ACID properties define database transactions. Atomicity (all or nothing), Consistency (valid state transitions), Isolation (independent runs), and Durability (persistence)."
        },
        {
            id: 'm2',
            question: "Which database Normal Form is designed to eliminate partial functional dependencies?",
            options: [
                "Second Normal Form (2NF)",
                "First Normal Form (1NF)",
                "Third Normal Form (3NF)",
                "Boyce-Codd Normal Form (BCNF)"
            ],
            answer: 0,
            explanation: "2NF requires the database to be in 1NF and guarantees that all non-key attributes are fully functionally dependent on the entire primary key."
        },
        {
            id: 'm3',
            question: "What is a primary key field from one table called when it is placed in another to create a link?",
            options: [
                "Foreign Key",
                "Candidate Key",
                "Super Key",
                "Composite Key"
            ],
            answer: 0,
            explanation: "A Foreign Key is a field in one table that references the Primary Key of another table, ensuring referential integrity."
        },
        {
            id: 'm4',
            question: "Which standard SQL command is used to add new records into a database table?",
            options: [
                "INSERT",
                "ADD",
                "UPDATE",
                "CREATE"
            ],
            answer: 0,
            explanation: "The INSERT INTO command adds new tuples (rows) to database relations (tables)."
        },
        {
            id: 'm5',
            question: "Which index tree structure is widely used in relational DBMS to optimize search and sequential range queries?",
            options: [
                "B+ Tree",
                "Binary Search Tree",
                "AVL Tree",
                "Red-Black Tree"
            ],
            answer: 0,
            explanation: "B+ Trees store data pointers only at the leaves, linked sequentially. This allows rapid range searches and fast O(log n) lookups."
        },
        {
            id: 'm6',
            question: "Which type of relational join returns all records when there is a match in either the left or right table?",
            options: [
                "Full Outer Join",
                "Inner Join",
                "Left Join",
                "Cross Join"
            ],
            answer: 0,
            explanation: "A Full Outer Join merges results of left and right outer joins, returning all matching records plus non-matching entries filled with NULLs."
        }
    ],
    networks: [
        {
            id: 'n1',
            question: "Which Transport Layer protocol provides reliable, connection-oriented packet delivery?",
            options: [
                "TCP",
                "UDP",
                "IP",
                "ICMP"
            ],
            answer: 0,
            explanation: "TCP (Transmission Control Protocol) establishes a virtual connection and handles packet sequencing, handshakes, and retransmissions for reliability."
        },
        {
            id: 'n2',
            question: "What default port number is used by secure HTTP connections (HTTPS)?",
            options: [
                "443",
                "80",
                "22",
                "8080"
            ],
            answer: 0,
            explanation: "HTTPS encrypts communications via SSL/TLS and listens on port 443 by default. Standard unencrypted HTTP uses port 80."
        },
        {
            id: 'n3',
            question: "What does the abbreviation DNS stand for in networking terms?",
            options: [
                "Domain Name System",
                "Dynamic Network Socket",
                "Distributed Node Service",
                "Data Network Security"
            ],
            answer: 0,
            explanation: "The Domain Name System (DNS) translates IP addresses to readable domains (e.g. 142.250.190.46 ➔ google.com)."
        },
        {
            id: 'n4',
            question: "Which networking device works at Layer 3 (Network Layer) to direct packets between networks?",
            options: [
                "Router",
                "Switch",
                "Hub",
                "Repeater"
            ],
            answer: 0,
            explanation: "Routers forward packets using logical Layer 3 IP addresses. Switches operate at Layer 2 (Data Link) using MAC addresses."
        },
        {
            id: 'n5',
            question: "Which protocol dynamically assigns IP addresses and network details to connecting client nodes?",
            options: [
                "DHCP",
                "DNS",
                "FTP",
                "SMTP"
            ],
            answer: 0,
            explanation: "DHCP (Dynamic Host Configuration Protocol) leases IP configurations to clients automatically, avoiding manual address assignments."
        },
        {
            id: 'n6',
            question: "What is the bit length of a standard IPv6 network address?",
            options: [
                "128 bits",
                "32 bits",
                "64 bits",
                "256 bits"
            ],
            answer: 0,
            explanation: "IPv6 uses 128-bit addresses (represented in hexadecimal), expanding IP availability exponentially compared to IPv4's 32-bit addresses."
        }
    ]
};

// ==========================================
// 2. SYNTHESIZED SOUND EFFECTS (Web Audio API)
// ==========================================
let audioCtx = null;
let soundEnabled = true;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    if (!soundEnabled) return;
    
    try {
        initAudio();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        const now = audioCtx.currentTime;
        const gain = audioCtx.createGain();
        gain.connect(audioCtx.destination);

        if (type === 'click') {
            const osc = audioCtx.createOscillator();
            osc.connect(gain);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        } 
        else if (type === 'correct') {
            // Arpeggio sound
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            osc1.connect(gain);
            osc2.connect(gain);
            
            osc1.type = 'triangle';
            osc2.type = 'sine';
            
            osc1.frequency.setValueAtTime(523.25, now); // C5
            osc1.frequency.setValueAtTime(659.25, now + 0.08); // E5
            osc1.frequency.setValueAtTime(783.99, now + 0.16); // G5
            
            osc2.frequency.setValueAtTime(1046.50, now + 0.24); // C6
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            
            osc1.start(now);
            osc1.stop(now + 0.35);
            osc2.start(now + 0.24);
            osc2.stop(now + 0.35);
        } 
        else if (type === 'incorrect') {
            const osc = audioCtx.createOscillator();
            osc.connect(gain);
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(130, now);
            osc.frequency.linearRampToValueAtTime(80, now + 0.25);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
            osc.start(now);
            osc.stop(now + 0.28);
        } 
        else if (type === 'lifeline') {
            const osc = audioCtx.createOscillator();
            osc.connect(gain);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(250, now);
            osc.frequency.exponentialRampToValueAtTime(850, now + 0.25);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        } 
        else if (type === 'tick') {
            const osc = audioCtx.createOscillator();
            osc.connect(gain);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now);
            gain.gain.setValueAtTime(0.02, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
            osc.start(now);
            osc.stop(now + 0.04);
        }
        else if (type === 'victory') {
            const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50];
            notes.forEach((freq, idx) => {
                const noteOsc = audioCtx.createOscillator();
                const noteGain = audioCtx.createGain();
                noteOsc.connect(noteGain);
                noteGain.connect(audioCtx.destination);
                noteOsc.type = 'sine';
                noteOsc.frequency.setValueAtTime(freq, now + idx * 0.08);
                noteGain.gain.setValueAtTime(0.08, now + idx * 0.08);
                noteGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
                noteOsc.start(now + idx * 0.08);
                noteOsc.stop(now + idx * 0.08 + 0.35);
            });
        }
    } catch (e) {
        console.error("Audio Synthesis Error: ", e);
    }
}

// ==========================================
// 3. APPLICATION STATE
// ==========================================
const state = {
    username: 'Explorer',
    avatar: 'lni-user',
    category: '',
    selectedQuestions: [],
    currentQuestionIdx: 0,
    score: 0,
    lifelines: {
        fiftyFifty: true,
        extraTime: true,
        skip: true
    },
    timerDuration: 15,
    timerRemaining: 15,
    timerInterval: null,
    history: [], // tracks { questionText, options, selectedIdx, correctIdx, explanation, isCorrect, timeSpent }
    isAnswered: false,
    startTime: null
};

// Available Avatars
const AVATARS = ['lni-user', 'lni-rocket', 'lni-bulb', 'lni-code', 'lni-database', 'lni-star', 'lni-heart', 'lni-crown', 'lni-cog', 'lni-game'];

// ==========================================
// 4. ROUTING & SCREEN TRANSITIONS
// ==========================================
function showScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active');
        screen.style.display = 'none';
    });
    const targetScreen = document.getElementById(`${screenId}-screen`);
    if (targetScreen) {
        targetScreen.style.display = (screenId === 'home' || screenId === 'quiz') ? 'grid' : 'flex';
        // Allow rendering display grid/flex before applying opacity/transforms
        setTimeout(() => {
            targetScreen.classList.add('active');
        }, 15);
    }
}

// ==========================================
// 5. LOCAL STORAGE & LEADERBOARD
// ==========================================
function getLeaderboard() {
    const data = localStorage.getItem('questmaster_leaderboard');
    return data ? JSON.parse(data) : [];
}

function saveScore(scoreData) {
    const leaderboard = getLeaderboard();
    leaderboard.push({
        id: Date.now().toString(),
        username: scoreData.username,
        avatar: scoreData.avatar,
        category: scoreData.category,
        score: scoreData.score,
        totalQuestions: scoreData.totalQuestions,
        percentage: scoreData.percentage,
        date: new Date().toLocaleDateString()
    });
    
    // Sort descending by percentage, then score
    leaderboard.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
    
    // Keep top 10
    const topTen = leaderboard.slice(0, 10);
    localStorage.setItem('questmaster_leaderboard', JSON.stringify(topTen));
    renderLeaderboard();
}

function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list');
    if (!leaderboardList) return;
    
    const leaderboard = getLeaderboard();
    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = `<div class="empty-state">No scores logged yet. Be the first!</div>`;
        return;
    }
    
    leaderboardList.innerHTML = leaderboard.map((entry, index) => {
        let rankClass = '';
        if (index === 0) rankClass = 'rank-gold';
        else if (index === 1) rankClass = 'rank-silver';
        else if (index === 2) rankClass = 'rank-bronze';
        
        const catMap = {
            dsa: 'Data Structures',
            os: 'Operating Systems',
            dbms: 'DBMS',
            networks: 'Computer Networks'
        };
        
        const avatarHtml = entry.avatar.startsWith('lni-') ? `<i class="lni ${entry.avatar}"></i>` : entry.avatar;
        
        return `
            <div class="leaderboard-item ${rankClass}">
                <div class="leaderboard-rank">#${index + 1}</div>
                <div class="leaderboard-user">
                    <span class="entry-avatar">${avatarHtml}</span>
                    <span class="entry-name">${escapeHTML(entry.username)}</span>
                </div>
                <div class="leaderboard-category">${catMap[entry.category] || entry.category}</div>
                <div class="leaderboard-score">${entry.score}/${entry.totalQuestions}</div>
            </div>
        `;
    }).join('');
}

// Utility to escape HTML
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// ==========================================
// 6. UI INTERACTION LISTENERS & ACTIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Render profile avatar grid
    const avatarGrid = document.getElementById('avatar-grid');
    if (avatarGrid) {
        avatarGrid.innerHTML = AVATARS.map((iconClass, idx) => `
            <div class="avatar-option ${idx === 0 ? 'selected' : ''}" data-avatar="${iconClass}"><i class="lni ${iconClass}"></i></div>
        `).join('');
        
        // Avatar selection handler
        avatarGrid.addEventListener('click', (e) => {
            const opt = e.target.closest('.avatar-option');
            if (!opt) return;
            playSound('click');
            avatarGrid.querySelectorAll('.avatar-option').forEach(el => el.classList.remove('selected'));
            opt.classList.add('selected');
            state.avatar = opt.dataset.avatar;
        });
    }

    // Sound toggle
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        // Load preference
        const savedSound = localStorage.getItem('questmaster_sound_enabled');
        if (savedSound !== null) {
            soundEnabled = savedSound === 'true';
            updateSoundToggleButton();
        }
        
        soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem('questmaster_sound_enabled', soundEnabled);
            updateSoundToggleButton();
            if (soundEnabled) {
                initAudio();
                playSound('click');
            }
        });
    }

    // Restore nickname from localstorage if exists
    const nameInput = document.getElementById('username-input');
    if (nameInput) {
        const savedName = localStorage.getItem('questmaster_username');
        if (savedName) {
            nameInput.value = savedName;
            state.username = savedName;
        }
        
        nameInput.addEventListener('input', (e) => {
            state.username = e.target.value.trim() || 'Explorer';
            localStorage.setItem('questmaster_username', state.username);
        });
    }

    // Category Choice Action
    const categoryGrid = document.getElementById('category-grid');
    if (categoryGrid) {
        categoryGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.category-card');
            if (!card) return;
            
            playSound('click');
            const cat = card.dataset.category;
            startQuiz(cat);
        });
    }

    // Playback Buttons
    const btnBackToHome = document.getElementById('btn-back-home');
    if (btnBackToHome) {
        btnBackToHome.addEventListener('click', () => {
            playSound('click');
            showScreen('home');
        });
    }
    
    const btnRestart = document.getElementById('btn-restart');
    if (btnRestart) {
        btnRestart.addEventListener('click', () => {
            playSound('click');
            startQuiz(state.category);
        });
    }

    const btnHomeFromResults = document.getElementById('btn-home-results');
    if (btnHomeFromResults) {
        btnHomeFromResults.addEventListener('click', () => {
            playSound('click');
            showScreen('home');
        });
    }

    // Lifeline Button Event Listeners
    const btnFiftyFifty = document.getElementById('lifeline-50-50');
    if (btnFiftyFifty) {
        btnFiftyFifty.addEventListener('click', () => {
            if (state.isAnswered || !state.lifelines.fiftyFifty) return;
            useFiftyFifty();
        });
    }

    const btnExtraTime = document.getElementById('lifeline-extra-time');
    if (btnExtraTime) {
        btnExtraTime.addEventListener('click', () => {
            if (state.isAnswered || !state.lifelines.extraTime) return;
            useExtraTime();
        });
    }

    const btnSkip = document.getElementById('lifeline-skip');
    if (btnSkip) {
        btnSkip.addEventListener('click', () => {
            if (state.isAnswered || !state.lifelines.skip) return;
            useSkip();
        });
    }

    // Next Question Button
    const btnNextQuestion = document.getElementById('btn-next-question');
    if (btnNextQuestion) {
        btnNextQuestion.addEventListener('click', () => {
            playSound('click');
            proceedNextQuestion();
        });
    }

    // Review Screen Toggle
    const btnReviewAnswers = document.getElementById('btn-review-answers');
    if (btnReviewAnswers) {
        btnReviewAnswers.addEventListener('click', () => {
            playSound('click');
            openReviewScreen();
        });
    }

    const btnCloseReview = document.getElementById('btn-close-review');
    if (btnCloseReview) {
        btnCloseReview.addEventListener('click', () => {
            playSound('click');
            showScreen('results');
        });
    }

    // Certificate Modal Bindings
    const btnGenCert = document.getElementById('btn-generate-cert');
    if (btnGenCert) {
        btnGenCert.addEventListener('click', () => {
            playSound('click');
            openCertificateModal();
        });
    }

    const btnClsCert = document.getElementById('btn-close-cert');
    if (btnClsCert) {
        btnClsCert.addEventListener('click', () => {
            playSound('click');
            closeCertificateModal();
        });
    }

    const btnPrtCert = document.getElementById('btn-print-cert');
    if (btnPrtCert) {
        btnPrtCert.addEventListener('click', () => {
            playSound('click');
            window.print();
        });
    }

    // Initial Leaderboard Load
    renderLeaderboard();
});

function updateSoundToggleButton() {
    const btn = document.getElementById('sound-toggle');
    if (!btn) return;
    if (soundEnabled) {
        btn.innerHTML = `<i class="lni lni-volume-mute"></i> Mute`;
        btn.classList.remove('muted');
    } else {
        btn.innerHTML = `<i class="lni lni-volume-high"></i> Unmute`;
        btn.classList.add('muted');
    }
}

// ==========================================
// 7. QUIZ GAMEPLAY CORE ENGINE
// ==========================================
function startQuiz(category) {
    initAudio();
    state.category = category;
    
    // Retrieve questions of selected category, clone them and shuffle them
    const originalQuestions = QUESTIONS[category] || [];
    if (originalQuestions.length === 0) return;
    
    // Shuffle array and choose up to 5 questions
    const selected = [...originalQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 5); // 5 questions per session
    
    // Generate target indices for the selected questions ensuring a pure random, pattern-free distribution
    const numQuestions = selected.length;
    let targetIndices;
    let isAllSame = true;
    while (isAllSame) {
        targetIndices = [];
        for (let i = 0; i < numQuestions; i++) {
            const numOptions = selected[i].options.length || 4;
            targetIndices.push(Math.floor(Math.random() * numOptions));
        }
        // Ensure they aren't all identical to avoid consecutive identical options
        if (numQuestions <= 1) {
            isAllSame = false;
        } else {
            isAllSame = targetIndices.every(val => val === targetIndices[0]);
        }
    }
    
    state.selectedQuestions = selected.map((q, idx) => {
        const cloned = JSON.parse(JSON.stringify(q));
        const numOptions = cloned.options.length;
        const correctAnswerText = cloned.options[cloned.answer];
        const incorrectOpts = cloned.options.filter((_, oIdx) => oIdx !== cloned.answer);
        
        // Shuffle incorrect options randomly
        for (let i = incorrectOpts.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [incorrectOpts[i], incorrectOpts[j]] = [incorrectOpts[j], incorrectOpts[i]];
        }
        
        const targetIdx = targetIndices[idx] % numOptions; // safety modulo
        const newOptions = [];
        let incorrectP = 0;
        for (let i = 0; i < numOptions; i++) {
            if (i === targetIdx) {
                newOptions.push(correctAnswerText);
            } else {
                newOptions.push(incorrectOpts[incorrectP++]);
            }
        }
        
        cloned.options = newOptions;
        cloned.answer = targetIdx;
        return cloned;
    });
    
    state.currentQuestionIdx = 0;
    state.score = 0;
    state.history = [];
    state.isAnswered = false;
    
    // Reset lifelines
    state.lifelines = {
        fiftyFifty: true,
        extraTime: true,
        skip: true
    };
    
    updateLifelineButtonsUI();
    showScreen('quiz');
    loadQuestion(0);
}

function updateLifelineButtonsUI() {
    const f50 = document.getElementById('lifeline-50-50');
    const fTime = document.getElementById('lifeline-extra-time');
    const fSkip = document.getElementById('lifeline-skip');
    
    if (f50) {
        f50.disabled = !state.lifelines.fiftyFifty;
        f50.classList.toggle('used', !state.lifelines.fiftyFifty);
    }
    if (fTime) {
        fTime.disabled = !state.lifelines.extraTime;
        fTime.classList.toggle('used', !state.lifelines.extraTime);
    }
    if (fSkip) {
        fSkip.disabled = !state.lifelines.skip;
        fSkip.classList.toggle('used', !state.lifelines.skip);
    }
}

function loadQuestion(index) {
    if (index >= state.selectedQuestions.length) {
        finishQuiz();
        return;
    }
    
    state.currentQuestionIdx = index;
    state.isAnswered = false;
    state.startTime = Date.now();
    
    const qData = state.selectedQuestions[index];
    
    // Update Score & Question Numbers in UI
    document.getElementById('current-question-num').innerText = index + 1;
    document.getElementById('total-questions-num').innerText = state.selectedQuestions.length;
    document.getElementById('live-score').innerText = state.score;
    
    // Setup Question Text
    const qTextContainer = document.getElementById('question-text');
    qTextContainer.innerText = qData.question;
    
    // Render Options Grid
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach((optText, optIdx) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-card';
        optionBtn.dataset.index = optIdx;
        optionBtn.innerHTML = `
            <span class="option-indicator">${String.fromCharCode(65 + optIdx)}</span>
            <span class="option-content">${escapeHTML(optText)}</span>
        `;
        optionBtn.addEventListener('click', () => handleOptionSelection(optIdx));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Hide Explanation Panel & Next Button
    const explanationPanel = document.getElementById('explanation-panel');
    if (explanationPanel) {
        explanationPanel.classList.remove('visible');
    }
    const btnNext = document.getElementById('btn-next-question');
    if (btnNext) {
        btnNext.style.display = 'none';
    }
    
    // Reset/Start Timer
    resetTimer();
    startTimer();
}

// ==========================================
// 8. TIMER CONTROLLER
// ==========================================
function startTimer() {
    state.timerRemaining = state.timerDuration;
    updateTimerUI();
    
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        state.timerRemaining--;
        updateTimerUI();
        
        if (state.timerRemaining <= 4 && state.timerRemaining > 0) {
            playSound('tick');
        }
        
        if (state.timerRemaining <= 0) {
            clearInterval(state.timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(state.timerInterval);
    state.timerRemaining = state.timerDuration;
}

function updateTimerUI() {
    const timerVal = document.getElementById('timer-val');
    const timerCircle = document.getElementById('timer-svg-circle');
    
    if (timerVal) {
        timerVal.innerText = state.timerRemaining;
    }
    
    if (timerCircle) {
        // Circumference of SVG circle (radius = 35) is 2 * pi * r = 220
        const circumference = 220;
        const strokeDashoffset = circumference - (state.timerRemaining / state.timerDuration) * circumference;
        timerCircle.style.strokeDashoffset = strokeDashoffset;
        
        // Color shifts based on time left
        const progressPercent = state.timerRemaining / state.timerDuration;
        if (progressPercent > 0.5) {
            timerCircle.style.stroke = 'var(--correct-emerald)';
        } else if (progressPercent > 0.2) {
            timerCircle.style.stroke = 'var(--warning-amber)';
        } else {
            timerCircle.style.stroke = 'var(--error-rose)';
        }
    }
}

function handleTimeout() {
    if (state.isAnswered) return;
    playSound('incorrect');
    revealAnswer(-1); // -1 specifies timeout (no selection)
}

// ==========================================
// 9. GAMEPLAY LOGIC & LIFELINES
// ==========================================
function handleOptionSelection(selectedIdx) {
    if (state.isAnswered) return;
    clearInterval(state.timerInterval);
    
    const qData = state.selectedQuestions[state.currentQuestionIdx];
    const isCorrect = (selectedIdx === qData.answer);
    
    if (isCorrect) {
        playSound('correct');
        state.score++;
        document.getElementById('live-score').innerText = state.score;
    } else {
        playSound('incorrect');
        // Vibrate browser client if available
        if (navigator.vibrate) {
            navigator.vibrate([150, 50, 150]);
        }
    }
    
    revealAnswer(selectedIdx);
}

function revealAnswer(selectedIdx) {
    state.isAnswered = true;
    clearInterval(state.timerInterval);
    
    const timeSpent = Math.round((Date.now() - state.startTime) / 1000);
    const qData = state.selectedQuestions[state.currentQuestionIdx];
    
    const isCorrect = selectedIdx === qData.answer;
    
    // Save to history
    state.history.push({
        questionText: qData.question,
        options: qData.options,
        selectedIdx: selectedIdx,
        correctIdx: qData.answer,
        explanation: qData.explanation,
        isCorrect: isCorrect,
        timeSpent: timeSpent
    });
    
    // Style Option Cards visually
    const optionsContainer = document.getElementById('options-container');
    const optionCards = optionsContainer.querySelectorAll('.option-card');
    
    optionCards.forEach((card, idx) => {
        card.disabled = true;
        
        if (idx === qData.answer) {
            card.classList.add('correct');
            // Pulsing highlight correct answer
        } else if (idx === selectedIdx) {
            card.classList.add('incorrect');
            card.classList.add('shake-anim');
        } else {
            card.classList.add('dimmed');
        }
    });
    
    // Show Answer Explanation Panel
    const explanationPanel = document.getElementById('explanation-panel');
    const explanationResultText = document.getElementById('explanation-result-text');
    const explanationBodyText = document.getElementById('explanation-body-text');
    
    if (explanationPanel) {
        if (selectedIdx === -1) {
            explanationResultText.innerHTML = `<span class="badge badge-error"><i class="lni lni-timer"></i> Time's Up!</span>`;
        } else if (isCorrect) {
            explanationResultText.innerHTML = `<span class="badge badge-success"><i class="lni lni-checkmark"></i> Correct!</span>`;
        } else {
            explanationResultText.innerHTML = `<span class="badge badge-error"><i class="lni lni-close"></i> Incorrect</span>`;
        }
        
        explanationBodyText.innerText = qData.explanation;
        explanationPanel.classList.add('visible');
    }
    
    // Display next button
    const btnNext = document.getElementById('btn-next-question');
    if (btnNext) {
        btnNext.style.display = 'block';
        if (state.currentQuestionIdx === state.selectedQuestions.length - 1) {
            btnNext.innerText = 'Finish Quiz 🏁';
        } else {
            btnNext.innerText = 'Next Question ➡️';
        }
    }
}

function proceedNextQuestion() {
    const nextIdx = state.currentQuestionIdx + 1;
    if (nextIdx < state.selectedQuestions.length) {
        loadQuestion(nextIdx);
    } else {
        finishQuiz();
    }
}

// --- Lifelines Impl ---
function useFiftyFifty() {
    playSound('lifeline');
    state.lifelines.fiftyFifty = false;
    updateLifelineButtonsUI();
    
    const qData = state.selectedQuestions[state.currentQuestionIdx];
    const correctIdx = qData.answer;
    
    // Get incorrect option indexes
    const incorrectIndexes = [];
    qData.options.forEach((_, idx) => {
        if (idx !== correctIdx) {
            incorrectIndexes.push(idx);
        }
    });
    
    // Choose two incorrect options to remove randomly
    const toRemove = incorrectIndexes.sort(() => Math.random() - 0.5).slice(0, 2);
    
    const optionCards = document.getElementById('options-container').querySelectorAll('.option-card');
    optionCards.forEach(card => {
        const idx = parseInt(card.dataset.index);
        if (toRemove.includes(idx)) {
            card.disabled = true;
            card.classList.add('disabled-fifty');
        }
    });
}

function useExtraTime() {
    playSound('lifeline');
    state.lifelines.extraTime = false;
    updateLifelineButtonsUI();
    
    state.timerRemaining = Math.min(state.timerRemaining + 15, state.timerDuration + 15);
    // Dynamic cap: if extra time is added, update duration visually for dynamic countdown calculations
    const prevDuration = state.timerDuration;
    state.timerDuration += 15;
    
    updateTimerUI();
    
    // Pulse Timer wrapper in UI to show action feedback
    const timerW = document.querySelector('.timer-wrapper');
    if (timerW) {
        timerW.classList.add('pulse-glow-amber');
        setTimeout(() => timerW.classList.remove('pulse-glow-amber'), 1000);
    }
}

function useSkip() {
    playSound('lifeline');
    state.lifelines.skip = false;
    updateLifelineButtonsUI();
    clearInterval(state.timerInterval);
    
    // Record current as skipped (isCorrect = false, timeSpent = 0)
    const qData = state.selectedQuestions[state.currentQuestionIdx];
    state.history.push({
        questionText: qData.question,
        options: qData.options,
        selectedIdx: -2, // -2 indicates skipped
        correctIdx: qData.answer,
        explanation: "Question skipped via lifeline. " + qData.explanation,
        isCorrect: false,
        timeSpent: 0
    });
    
    proceedNextQuestion();
}

// ==========================================
// 10. SCORE SUMMARY & REVIEW PANEL
// ==========================================
function finishQuiz() {
    clearInterval(state.timerInterval);
    playSound('victory');
    
    const totalQ = state.selectedQuestions.length;
    const percentage = Math.round((state.score / totalQ) * 100);
    
    // UI Updates
    document.getElementById('summary-avatar').innerHTML = state.avatar.startsWith('lni-') ? `<i class="lni ${state.avatar}"></i>` : state.avatar;
    document.getElementById('summary-name').innerText = state.username;
    document.getElementById('summary-score-value').innerText = `${state.score} / ${totalQ}`;
    document.getElementById('summary-accuracy').innerText = `${percentage}%`;
    
    // Performance gauge updates
    const accuracyBarFill = document.getElementById('summary-accuracy-fill');
    if (accuracyBarFill) {
        accuracyBarFill.style.width = `${percentage}%`;
        if (percentage >= 80) {
            accuracyBarFill.style.backgroundColor = 'var(--correct-emerald)';
        } else if (percentage >= 50) {
            accuracyBarFill.style.backgroundColor = 'var(--warning-amber)';
        } else {
            accuracyBarFill.style.backgroundColor = 'var(--error-rose)';
        }
    }
    
    // Custom Victory message
    const msgEl = document.getElementById('summary-message');
    if (msgEl) {
        if (percentage === 100) {
            msgEl.innerText = "Perfect Score! You're a Grandmaster!";
        } else if (percentage >= 80) {
            msgEl.innerText = "Outstanding job! Superb knowledge!";
        } else if (percentage >= 50) {
            msgEl.innerText = "Pretty good! Keep practicing to master this category!";
        } else {
            msgEl.innerText = "Keep learning! Try again to improve your score.";
        }
    }
    
    // Save to LocalStorage leaderboard
    saveScore({
        username: state.username,
        avatar: state.avatar,
        category: state.category,
        score: state.score,
        totalQuestions: totalQ,
        percentage: percentage
    });
    
    showScreen('results');
    
    // Confetti effect if percentage is high
    if (percentage >= 80) {
        triggerConfetti();
    }
}

function openReviewScreen() {
    const container = document.getElementById('review-list-container');
    if (!container) return;
    
    container.innerHTML = state.history.map((hist, idx) => {
        let statusBadge = '';
        let cardBorderClass = '';
        
        if (hist.selectedIdx === hist.correctIdx) {
            statusBadge = `<span class="badge badge-success"><i class="lni lni-checkmark"></i> Correct</span>`;
            cardBorderClass = 'border-success';
        } else if (hist.selectedIdx === -1) {
            statusBadge = `<span class="badge badge-error"><i class="lni lni-timer"></i> Timeout</span>`;
            cardBorderClass = 'border-error';
        } else if (hist.selectedIdx === -2) {
            statusBadge = `<span class="badge badge-warning"><i class="lni lni-forward"></i> Skipped</span>`;
            cardBorderClass = 'border-warning';
        } else {
            statusBadge = `<span class="badge badge-error"><i class="lni lni-close"></i> Incorrect</span>`;
            cardBorderClass = 'border-error';
        }
        
        // Formulate options review
        const optionsListHtml = hist.options.map((opt, oIdx) => {
            let stateClass = '';
            let marker = '';
            
            if (oIdx === hist.correctIdx) {
                stateClass = 'review-correct';
                marker = ' (Correct Answer)';
            } else if (oIdx === hist.selectedIdx) {
                stateClass = 'review-incorrect';
                marker = ' (Your Answer)';
            }
            
            return `<li class="${stateClass}">${String.fromCharCode(65 + oIdx)}. ${escapeHTML(opt)}${marker}</li>`;
        }).join('');
        
        return `
            <div class="review-card ${cardBorderClass}">
                <div class="review-card-header">
                    <span class="review-question-num">Question ${idx + 1}</span>
                    ${statusBadge}
                </div>
                <div class="review-question-text">${escapeHTML(hist.questionText)}</div>
                <ul class="review-options-list">
                    ${optionsListHtml}
                </ul>
                <div class="review-explanation">
                    <strong>Explanation:</strong> ${escapeHTML(hist.explanation)}
                </div>
            </div>
        `;
    }).join('');
    
    showScreen('review');
}

// ==========================================
// 11. DECORATIVE / ANIMATION FX (Confetti)
// ==========================================
function triggerConfetti() {
    const count = 120;
    const defaults = {
        origin: { y: 0.7 }
    };
    
    // Since we don't have external libraries, we can write a simple SVG or DOM-based particle explosion!
    const canvas = document.createElement('div');
    canvas.id = 'confetti-container';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);
    
    const colors = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#ec4899'];
    
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'confetti-particle';
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = `${Math.random() * 100}vw`;
        p.style.top = `-20px`;
        p.style.width = `${Math.random() * 8 + 6}px`;
        p.style.height = `${Math.random() * 12 + 6}px`;
        p.style.opacity = Math.random();
        p.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // CSS Animation properties dynamically
        p.style.animation = `confetti-fall ${Math.random() * 2 + 2}s linear forwards`;
        
        canvas.appendChild(p);
    }
    
    setTimeout(() => {
        canvas.remove();
    }, 4500);
}

// ==========================================
// 12. CERTIFICATE GENERATION LOGIC
// ==========================================
function openCertificateModal() {
    const catMap = {
        dsa: 'Data Structures & Algorithms',
        os: 'Operating Systems',
        dbms: 'Database Management Systems',
        networks: 'Computer Networks'
    };
    
    const percentage = Math.round((state.score / state.selectedQuestions.length) * 100);
    
    document.getElementById('cert-user-name').innerText = state.username;
    document.getElementById('cert-category-name').innerText = catMap[state.category] || state.category;
    document.getElementById('cert-score-val').innerText = `${state.score} / ${state.selectedQuestions.length}`;
    document.getElementById('cert-percent-val').innerText = `${percentage}%`;
    document.getElementById('cert-date-val').innerText = new Date().toLocaleDateString();
    
    const modal = document.getElementById('cert-modal');
    if (modal) {
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
        }, 15);
    }
}

function closeCertificateModal() {
    const modal = document.getElementById('cert-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}
