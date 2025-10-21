// Supabase 설정 - 환경 변수에서 가져오기
const SUPABASE_URL = import.meta.env?.VITE_SUPABASE_URL || window.SUPABASE_URL || 'https://eqrcxduppglellssgwmq.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || window.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxcmN4ZHVwcGdsZWxsc3Nnd21xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NTYxNjcsImV4cCI6MjA3NjUzMjE2N30.DkGr0TVmorwQpooHwR7dqi3v_g7X1sRw4wgH51ubZWM';

// Supabase 클라이언트 초기화
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 게임 상태 관리
class CardFlipGame {
    constructor() {
        this.gameBoard = document.getElementById('game-board');
        this.timerElement = document.getElementById('timer');
        this.movesElement = document.getElementById('moves');
        this.scoreElement = document.getElementById('score');
        this.startBtn = document.getElementById('start-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.difficultySelect = document.getElementById('difficulty-select');
        this.themeSelect = document.getElementById('theme-select');
        this.leaderboardBtn = document.getElementById('leaderboard-btn');
        this.statsBtn = document.getElementById('stats-btn');
        
        // 게임 상태
        this.gameState = 'waiting'; // waiting, playing, completed
        this.cards = [];
        this.flippedCards = [];
        this.matchedCards = [];
        this.moves = 0;
        this.score = 0;
        this.startTime = null;
        this.timerInterval = null;
        
        // 게임 설정
        this.difficulties = {
            easy: { size: 2, pairs: 2 },
            medium: { size: 3, pairs: 4 },
            hard: { size: 4, pairs: 8 }
        };
        
        // 카드 테마
        this.cardThemes = {
            emoji: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔'],
            number: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16'],
            symbol: ['♠', '♥', '♦', '♣', '★', '☆', '●', '○', '▲', '△', '■', '□', '◆', '◇', '▲', '▼']
        };
        
        this.currentTheme = 'emoji';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.createGameBoard();
        this.updateDisplay();
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.difficultySelect.addEventListener('change', () => this.resetGame());
        this.themeSelect.addEventListener('change', () => this.changeTheme());
        this.leaderboardBtn.addEventListener('click', () => this.showLeaderboard());
        this.statsBtn.addEventListener('click', () => this.showStats());
        
        // 모달 이벤트
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.hideModal('game-complete-modal');
            this.resetGame();
        });
        
        document.getElementById('save-score-btn').addEventListener('click', () => this.saveScore());
        document.getElementById('close-leaderboard-btn').addEventListener('click', () => {
            this.hideModal('leaderboard-modal');
        });
        
        document.getElementById('close-stats-btn').addEventListener('click', () => {
            this.hideModal('stats-modal');
        });
        
        // 리더보드 탭 이벤트
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.loadLeaderboard(e.target.dataset.difficulty);
            });
        });
        
        // 모달 외부 클릭으로 닫기
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal(modal.id);
                }
            });
        });
    }
    
    createGameBoard() {
        this.gameBoard.innerHTML = '';
        const difficulty = this.difficultySelect.value;
        const config = this.difficulties[difficulty];
        
        this.gameBoard.className = `game-board ${difficulty}`;
        
        // 카드 쌍 생성
        const cardPairs = this.generateCardPairs(config.pairs);
        this.cards = this.shuffleCards(cardPairs);
        
        // 카드 DOM 요소 생성
        this.cards.forEach((card, index) => {
            const cardElement = this.createCardElement(card, index);
            this.gameBoard.appendChild(cardElement);
        });
    }
    
    generateCardPairs(pairCount) {
        const pairs = [];
        const symbols = this.cardThemes[this.currentTheme];
        
        for (let i = 0; i < pairCount; i++) {
            const symbol = symbols[i % symbols.length];
            pairs.push(
                { id: i * 2, symbol: symbol, pairId: i },
                { id: i * 2 + 1, symbol: symbol, pairId: i }
            );
        }
        
        return pairs;
    }
    
    shuffleCards(cards) {
        const shuffled = [...cards];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    createCardElement(card, index) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        cardDiv.dataset.cardId = card.id;
        cardDiv.dataset.pairId = card.pairId;
        cardDiv.dataset.index = index;
        
        const cardBack = document.createElement('div');
        cardBack.className = 'card-face card-back';
        
        const cardFront = document.createElement('div');
        cardFront.className = `card-face card-front ${this.currentTheme}`;
        cardFront.textContent = card.symbol;
        
        cardDiv.appendChild(cardBack);
        cardDiv.appendChild(cardFront);
        
        cardDiv.addEventListener('click', () => this.flipCard(cardDiv));
        
        return cardDiv;
    }
    
    startGame() {
        this.gameState = 'playing';
        this.startTime = Date.now();
        this.startTimer();
        this.startBtn.textContent = '게임 중...';
        this.startBtn.disabled = true;
        this.updateDisplay();
    }
    
    resetGame() {
        this.gameState = 'waiting';
        this.flippedCards = [];
        this.matchedCards = [];
        this.moves = 0;
        this.score = 0;
        this.startTime = null;
        this.stopTimer();
        this.startBtn.textContent = '게임 시작';
        this.startBtn.disabled = false;
        this.createGameBoard();
        this.updateDisplay();
    }
    
    changeTheme() {
        this.currentTheme = this.themeSelect.value;
        if (this.gameState === 'waiting') {
            this.createGameBoard();
        }
    }
    
    flipCard(cardElement) {
        if (this.gameState !== 'playing') return;
        if (cardElement.classList.contains('flipped')) return;
        if (cardElement.classList.contains('matched')) return;
        if (this.flippedCards.length >= 2) return;
        
        cardElement.classList.add('flipped');
        this.flippedCards.push(cardElement);
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.checkMatch();
        }
        
        this.updateDisplay();
    }
    
    checkMatch() {
        const [card1, card2] = this.flippedCards;
        const pairId1 = card1.dataset.pairId;
        const pairId2 = card2.dataset.pairId;
        
        if (pairId1 === pairId2) {
            // 매칭 성공
            setTimeout(() => {
                card1.classList.add('matched');
                card2.classList.add('matched');
                this.matchedCards.push(card1, card2);
                this.flippedCards = [];
                
                this.checkGameComplete();
                this.updateDisplay();
            }, 500);
        } else {
            // 매칭 실패
            setTimeout(() => {
                card1.classList.add('mismatch');
                card2.classList.add('mismatch');
                
                setTimeout(() => {
                    card1.classList.remove('flipped', 'mismatch');
                    card2.classList.remove('flipped', 'mismatch');
                    this.flippedCards = [];
                }, 500);
            }, 1000);
        }
    }
    
    checkGameComplete() {
        const difficulty = this.difficultySelect.value;
        const config = this.difficulties[difficulty];
        const totalPairs = config.pairs;
        
        if (this.matchedCards.length === totalPairs * 2) {
            this.completeGame();
        }
    }
    
    completeGame() {
        this.gameState = 'completed';
        this.stopTimer();
        this.calculateScore();
        this.showGameCompleteModal();
    }
    
    calculateScore() {
        const timeTaken = Math.floor((Date.now() - this.startTime) / 1000);
        const difficulty = this.difficultySelect.value;
        const config = this.difficulties[difficulty];
        
        // 점수 계산: 시간이 빠를수록, 이동이 적을수록 높은 점수
        const timeBonus = Math.max(0, 300 - timeTaken) * 10; // 5분 기준
        const moveBonus = Math.max(0, (config.pairs * 2) - this.moves) * 50; // 최소 이동 횟수 기준
        const difficultyMultiplier = { easy: 1, medium: 1.5, hard: 2 };
        
        this.score = Math.floor((timeBonus + moveBonus) * difficultyMultiplier[difficulty]);
    }
    
    startTimer() {
        this.timerInterval = setInterval(() => {
            if (this.startTime) {
                const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                this.timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);
    }
    
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    
    updateDisplay() {
        this.movesElement.textContent = this.moves;
        this.scoreElement.textContent = this.score;
    }
    
    showGameCompleteModal() {
        const modal = document.getElementById('game-complete-modal');
        const finalTime = this.timerElement.textContent;
        
        document.getElementById('final-time').textContent = finalTime;
        document.getElementById('final-moves').textContent = this.moves;
        document.getElementById('final-score').textContent = this.score;
        
        this.showModal('game-complete-modal');
    }
    
    showLeaderboard() {
        this.showModal('leaderboard-modal');
        this.loadLeaderboard('medium'); // 기본으로 보통 난이도 표시
    }
    
    async showStats() {
        this.showModal('stats-modal');
        await this.loadStats();
    }
    
    showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }
    
    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }
    
    // Supabase 연동 함수들
    async saveScore() {
        this.showLoading(true);
        
        try {
            const playerName = prompt('플레이어 이름을 입력하세요:');
            if (!playerName) {
                this.showLoading(false);
                return;
            }
            
            // 시간을 초 단위로 변환
            const timeString = this.timerElement.textContent;
            const [minutes, seconds] = timeString.split(':').map(Number);
            const timeSeconds = minutes * 60 + seconds;
            
            const scoreData = {
                player_name: playerName,
                score: this.score,
                moves: this.moves,
                time_seconds: timeSeconds,
                difficulty: this.difficultySelect.value,
                game_mode: 'classic'
            };
            
            // Supabase에 점수 저장
            const { data, error } = await supabase
                .from('game_scores')
                .insert([scoreData])
                .select();
            
            if (error) {
                throw error;
            }
            
            alert('점수가 저장되었습니다!');
            this.hideModal('game-complete-modal');
            
        } catch (error) {
            console.error('점수 저장 실패:', error);
            alert('점수 저장에 실패했습니다: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }
    
    async loadLeaderboard(difficulty) {
        const leaderboardContent = document.getElementById('leaderboard-content');
        leaderboardContent.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">로딩 중...</p>';
        
        try {
            // Supabase에서 점수 데이터 가져오기
            const { data: scores, error } = await supabase
                .from('game_scores')
                .select('*')
                .eq('difficulty', difficulty)
                .order('score', { ascending: false })
                .limit(10);
            
            if (error) {
                throw error;
            }
            
            if (scores.length === 0) {
                leaderboardContent.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">아직 기록이 없습니다.</p>';
                return;
            }
            
            leaderboardContent.innerHTML = scores.map((score, index) => {
                const minutes = Math.floor(score.time_seconds / 60);
                const seconds = score.time_seconds % 60;
                const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                return `
                    <div class="leaderboard-item">
                        <div class="leaderboard-rank">#${index + 1}</div>
                        <div>
                            <div class="leaderboard-score">${score.player_name}</div>
                            <div class="leaderboard-time">${timeString} • ${score.moves}회 이동</div>
                        </div>
                        <div class="leaderboard-score">${score.score}점</div>
                    </div>
                `;
            }).join('');
            
        } catch (error) {
            console.error('리더보드 로드 실패:', error);
            leaderboardContent.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">리더보드를 불러올 수 없습니다.</p>';
        }
    }
    
    async loadStats() {
        try {
            // Supabase에서 모든 점수 데이터 가져오기
            const { data: allScores, error } = await supabase
                .from('game_scores')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
                throw error;
            }
            
            if (allScores.length === 0) {
                this.displayEmptyStats();
                return;
            }
            
            // 전체 통계 계산
            const totalGames = allScores.length;
            const bestScore = Math.max(...allScores.map(s => s.score));
            const avgScore = Math.round(allScores.reduce((sum, s) => sum + s.score, 0) / totalGames);
            const bestTime = Math.min(...allScores.map(s => s.time_seconds));
            
            // 전체 통계 표시
            document.getElementById('total-games').textContent = totalGames;
            document.getElementById('best-score').textContent = bestScore;
            document.getElementById('avg-score').textContent = avgScore;
            document.getElementById('best-time').textContent = this.formatTime(bestTime);
            
            // 난이도별 통계 계산 및 표시
            this.displayDifficultyStats(allScores);
            
        } catch (error) {
            console.error('통계 로드 실패:', error);
            this.displayEmptyStats();
        }
    }
    
    displayEmptyStats() {
        document.getElementById('total-games').textContent = '0';
        document.getElementById('best-score').textContent = '0';
        document.getElementById('avg-score').textContent = '0';
        document.getElementById('best-time').textContent = '00:00';
        document.getElementById('difficulty-stats').innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">아직 게임 기록이 없습니다.</p>';
    }
    
    displayDifficultyStats(allScores) {
        const difficultyStats = {};
        
        // 난이도별로 그룹화
        allScores.forEach(score => {
            if (!difficultyStats[score.difficulty]) {
                difficultyStats[score.difficulty] = [];
            }
            difficultyStats[score.difficulty].push(score);
        });
        
        // 난이도별 통계 HTML 생성
        const difficultyStatsHTML = Object.entries(difficultyStats).map(([difficulty, scores]) => {
            const gameCount = scores.length;
            const bestScore = Math.max(...scores.map(s => s.score));
            const avgScore = Math.round(scores.reduce((sum, s) => sum + s.score, 0) / gameCount);
            const bestTime = Math.min(...scores.map(s => s.time_seconds));
            const avgMoves = Math.round(scores.reduce((sum, s) => sum + s.moves, 0) / gameCount);
            
            return `
                <div class="difficulty-stat-item">
                    <div class="difficulty-stat-header">${this.getDifficultyName(difficulty)}</div>
                    <div class="difficulty-stat-details">
                        <div>게임 수: ${gameCount}</div>
                        <div>최고 점수: ${bestScore}</div>
                        <div>평균 점수: ${avgScore}</div>
                        <div>최단 시간: ${this.formatTime(bestTime)}</div>
                        <div>평균 이동: ${avgMoves}회</div>
                    </div>
                </div>
            `;
        }).join('');
        
        document.getElementById('difficulty-stats').innerHTML = difficultyStatsHTML;
    }
    
    getDifficultyName(difficulty) {
        const names = {
            easy: '쉬움 (2x2)',
            medium: '보통 (3x3)',
            hard: '어려움 (4x4)'
        };
        return names[difficulty] || difficulty;
    }
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    showLoading(show) {
        document.getElementById('loading-spinner').style.display = show ? 'block' : 'none';
    }
}

// 게임 초기화
document.addEventListener('DOMContentLoaded', () => {
    const game = new CardFlipGame();
    
    // 키보드 단축키
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                if (modal.style.display === 'block') {
                    modal.style.display = 'none';
                }
            });
        }
        
        if (e.key === ' ' && game.gameState === 'waiting') {
            e.preventDefault();
            game.startGame();
        }
        
        if (e.key === 'r' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            game.resetGame();
        }
    });
    
    // 게임 인스턴스를 전역에서 접근 가능하게 설정 (디버깅용)
    window.game = game;
});

// 서비스 워커 등록 (PWA 지원)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
