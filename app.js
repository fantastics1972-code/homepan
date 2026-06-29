// Naver Home Board Master Guide - Interactive Application Logic

// 1. Tab Switching Functionality
function switchTab(tabId) {
    // Hide all tab content sections
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    // Show active tab content
    const targetSection = document.getElementById('section-' + tabId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    // Reset button styles
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'text-emerald-700', 'shadow-sm');
        btn.classList.add('text-slate-600', 'hover:bg-white/50');
    });

    // Style active button
    const activeBtn = document.getElementById('tab-' + tabId);
    if (activeBtn) {
        activeBtn.classList.remove('text-slate-600', 'hover:bg-white/50');
        activeBtn.classList.add('bg-white', 'text-emerald-700', 'shadow-sm');
    }
}

// 2. Card Category Filtering
function filterCards(category) {
    // Update filter button styling
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-emerald-600', 'text-white');
        btn.classList.add('bg-slate-200', 'text-slate-600', 'hover:bg-slate-300');
    });

    // Handle button highlight based on event source or category string
    if (event && event.target && event.target.classList.contains('filter-btn')) {
        event.target.classList.remove('bg-slate-200', 'text-slate-600', 'hover:bg-slate-300');
        event.target.classList.add('bg-emerald-600', 'text-white');
    }

    // Filter formula cards
    document.querySelectorAll('.formula-card').forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// 3. Interactive Checklist Logic
function updateChecklist() {
    const checkboxes = document.querySelectorAll('#checkbox-group input[type="checkbox"]');
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    const total = checkboxes.length;

    // Calculate percentage
    const percent = Math.round((checkedCount / total) * 100);
    const progressEl = document.getElementById('checklist-progress');
    if (progressEl) {
        progressEl.style.width = percent + '%';
    }

    // Update count display
    const countEl = document.getElementById('checklist-count');
    if (countEl) {
        countEl.innerText = `체크 항목: ${checkedCount} / ${total}개`;
    }

    // Determine optimization status text
    let statusText = "준비 단계 🛑";
    if (checkedCount >= 13) {
        statusText = "홈판 상위 노출 프리패스! 🚀🌟";
    } else if (checkedCount >= 10) {
        statusText = "최적화 완료 수준 👍";
    } else if (checkedCount >= 6) {
        statusText = "어느 정도 가다듬은 수준 ✍";
    } else if (checkedCount >= 1) {
        statusText = "작성 시작 단계 ✍";
    }

    const statusEl = document.getElementById('checklist-status');
    if (statusEl) {
        statusEl.innerText = statusText;
    }
}

// 4. Profit Simulator Calculation Logic
function calculateProfit() {
    const visitors = parseInt(document.getElementById('input-visitors').value);
    const ctr = parseFloat(document.getElementById('input-ctr').value) / 100;
    const cpaSales = parseInt(document.getElementById('input-cpa-sales').value);
    const cpaCommission = parseInt(document.getElementById('input-cpa-commission').value);

    // Update value text labels
    document.getElementById('val-visitors-txt').innerText = visitors.toLocaleString() + " 명";
    document.getElementById('val-ctr-txt').innerText = (ctr * 100).toFixed(1) + " %";
    document.getElementById('val-cpa-sales-txt').innerText = cpaSales + " 건";
    document.getElementById('val-cpa-commission-txt').innerText = cpaCommission.toLocaleString() + " 원";

    // Adpost: daily traffic * CTR * 300 KRW avg click value * 30 days
    const adpostDailyClicks = visitors * ctr;
    const adpostMonthlyProfit = Math.round(adpostDailyClicks * 300 * 30);

    // CPA Marketing: monthly sales count * commission per sale
    const cpaMonthlyProfit = cpaSales * cpaCommission;

    const totalProfit = adpostMonthlyProfit + cpaMonthlyProfit;

    // Display formatted results
    document.getElementById('res-adpost').innerText = "₩" + adpostMonthlyProfit.toLocaleString() + " 원";
    document.getElementById('res-cpa').innerText = "₩" + cpaMonthlyProfit.toLocaleString() + " 원";
    document.getElementById('res-total').innerText = "₩" + totalProfit.toLocaleString() + " 원";
}

// 5. Custom AI Blog Prompt Generator Logic
function generatePrompt() {
    const topic = document.getElementById('prompt-topic').value;
    const tone = document.getElementById('prompt-tone').value;

    let topicPrompt = "";
    let tonePrompt = "";

    // Set topic instructions
    if (topic === 'star') {
        topicPrompt = `[목표 주제]: 네이버 모바일 홈판 '연예/스타' 판 노출 목적 블로그 글
[필수 핵심 소스]: 최근 소속사 오피셜 입장, 신뢰할 수 있는 언론보도 팩트 데이터 기반.
[구조 요건]:
1. 후킹 헤드라인 (따옴표 활용, 클릭을 자극하는 갈등 구도 또는 극적 연출)
2. 인트로 (AI 느낌이 전혀 없는 감정 이입형 도입부, 독자의 호기심 유발)
3. 본문 1부 (인물 배경 및 핵심 사건의 발단 정리)
4. 본문 2부 (최신 팩트와 대중의 반응 교차 분석)
5. 아웃트로 (명예훼손 리스크를 피할 수 있는 중립적 마무리와 이웃 추가 유도)`;
    } else if (topic === 'car') {
        topicPrompt = `[목표 주제]: 네이버 모바일 홈판 '자동차/테크' 판 노출 목적 신차 리뷰 및 시승 정보
[필수 핵심 소스]: 공식 카탈로그 스펙 정보, 가격표 정보, 실차주 커뮤니티의 실제 결함/단점 이슈.
[구조 요건]:
1. 후킹 헤드라인 (가격, 연비, 대기 기간 수치 구체적으로 제시)
2. 인트로 (신차 구매 희망자의 페인 포인트를 직접 저격하는 문구)
3. 본문 1부 (핵심 제원 표 정리, 트림별 추천 가이드)
4. 본문 2부 (오너들이 꼽는 의외의 실사용 단점 및 결함 정보)
5. 아웃트로 (가성비 요약, 관련 핫딜 액세서리 구매 링크 자리 확보)`;
    } else if (topic === 'economy') {
        topicPrompt = `[목표 주제]: 네이버 모바일 홈판 '비즈니스/경제' 판 노출용 재테크 및 주식/부동산 분석 정보
[필수 핵심 소스]: 금융감독원 공시 데이터, 증권사 리포트 핵심 수치, 세법 개정 오피셜 보도자료.
[구조 요건]:
1. 후킹 헤드라인 (구체적인 금액, 절세 액수, 목표 수익률 수치 강조)
2. 인트로 (금리 변동 및 시장 상황 요약하며 글의 독창적 가치 어필)
3. 본문 1부 (이해하기 쉬운 도표 형태의 핵심 수치/혜택 비교)
4. 본문 2부 (일반인이 놓치기 쉬운 필수 리스크 및 주의사항 체크리스트)
5. 아웃트로 (향후 대응 전략 3단계 제언 및 관련 추천 도서/서비스 커넥트)`;
    }

    // Set tone instructions
    if (tone === 'friendly') {
        tonePrompt = `
[말투 및 톤앤매너]:
- 4050 독자가 읽기에 눈이 피로하지 않도록 19px 가운데 정렬을 전제로 부드럽고 친숙하게 작성해 주세요.
- 경어체(~해요, ~입니다, ~였죠)를 사용하며, 지나치게 인공지능 같은 격식체(~에 대하여 알아보겠습니다 등)는 철저히 배제해 주세요.
- 문장 길이는 짧게 유지하고 문장 사이에 여백을 충분히 두세요.`;
    } else if (tone === 'professional') {
        tonePrompt = `
[말투 및 톤앤매너]:
- 전문적인 분석가 느낌의 차분하고 논리 정연한 글씨체를 반영해 주세요.
- 단정하고 정확한 어조(~입니다, ~가 분석됩니다, ~를 확인해야 합니다)를 구사하세요.
- 전문 용어는 쉽게 풀어서 설명하되, 정확한 팩트와 수치 데이터 위주로 간결히 서술해 주세요.`;
    } else if (tone === 'exciting') {
        tonePrompt = `
[말투 및 톤앤매너]:
- 실시간으로 주목해야 하는 트렌디하고 화제성이 넘치는 톤을 유지해 주세요.
- 강력한 도입부와 느낌표, 구어체 표현을 섞어가며 흥미진진한 갈등이나 신차의 파격적인 매력을 입체적으로 보여주세요.
- 문단 중간중간 반전 요소와 자극적 질문을 배치하여 체류시간을 극대화해 주세요.`;
    }

    // Output formatted final prompt
    const finalPrompt = `${topicPrompt}\n${tonePrompt}\n\n[출력 지침]: 위 주제와 톤앤매너 조건에 정확히 부합하도록, 할루시네이션(거짓 정보) 없이 실시간 트렌드를 반영한 약 1,500자 분량의 네이버 홈판 맞춤형 고가독성 블로그 글 초안을 만들어 주세요.`;
    document.getElementById('prompt-result-box').value = finalPrompt;
}

// 6. Copy Prompt Text and Show Toast Notification
function copyPromptText() {
    const resultBox = document.getElementById('prompt-result-box');
    if (!resultBox || !resultBox.value) return;

    navigator.clipboard.writeText(resultBox.value).then(() => {
        // Show Toast Notification
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        if (toast && toastMsg) {
            toastMsg.innerText = "프롬프트 복사 완료! AI 툴에 붙여넣으세요.";
            toast.style.transform = "translateY(0)";
            toast.style.opacity = "1";

            // Hide after 3 seconds
            setTimeout(() => {
                toast.style.transform = "translateY(80px)";
                toast.style.opacity = "0";
            }, 3000);
        }
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

// 7. Mobile Simulator Preview Rendering
function renderSimulatorText() {
    const inputText = document.getElementById('input-test-content').value;
    const simulatedTextEl = document.getElementById('simulated-text');

    if (simulatedTextEl) {
        if (inputText.trim() === "") {
            simulatedTextEl.innerHTML = `이곳에 내용을 적으시면<br>실제 네이버 모바일 화면처럼<br>마루부리 19px 서체와<br>가운데 정렬 옵션으로<br>가독성을 사전에<br>검증해볼 수 있습니다.`;
        } else {
            // Replace line breaks with HTML line breaks to maintain user format
            simulatedTextEl.innerHTML = inputText.replace(/\n/g, '<br>');
        }
    }
}

// Initialize default values when the page loads
window.addEventListener('DOMContentLoaded', () => {
    // Generate initial prompt
    generatePrompt();
    // Run initial profit calculation
    calculateProfit();
    // Run initial checklist calculation
    updateChecklist();
});
