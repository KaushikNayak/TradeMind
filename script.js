// Application State
const appState = {
    activeNav: 'ai-hub',
    dataSources: {
        'market-data': true,
        'internal-reports': true,
        'news': false
    },
    commodityType: 'all',
    currentQuery: null
};

// Sample AI Responses
const aiResponses = {
    'summarize-wti': {
        title: 'WTI Crude Oil - Today\'s Summary',
        content: `**Market Overview:**
WTI Crude Oil futures are trading at $78.45 per barrel, up 1.2% from yesterday's close. The market is showing bullish momentum driven by supply concerns and increased demand forecasts.

**Key Highlights:**
• Inventory levels decreased by 2.3M barrels, exceeding analyst expectations
• OPEC+ production cuts continue to support prices
• Geopolitical tensions in key producing regions remain a concern

**Technical Analysis:**
The current price is above the 50-day moving average, indicating short-term bullish sentiment. Resistance levels are seen at $80.00, with support at $76.50.

**Recommendation:**
Monitor inventory reports and geopolitical developments closely. Consider taking profits near resistance levels.`
    },
    'lng-sentiment': {
        title: 'LNG Export Market Sentiment',
        content: `**Overall Sentiment: Bullish**

The Liquefied Natural Gas (LNG) export market is experiencing positive sentiment driven by several key factors:

**Positive Factors:**
• Strong demand from Asian markets, particularly China and Japan
• European demand remains elevated due to energy security concerns
• New export terminals coming online in the US Gulf Coast
• Favorable pricing differentials between US and international markets

**Market Data:**
• US LNG exports reached 12.8 Bcf/d last week, up 5% from previous week
• Asian spot prices for LNG are trading at $14.50/MMBtu
• European TTF prices are at €35/MWh

**Challenges:**
• Weather-related demand fluctuations
• Competition from renewable energy sources
• Infrastructure constraints in some regions

**Outlook:**
Short-term sentiment remains positive, with expectations of continued strong export volumes through Q2.`
    },
    'compare-brent-wti': {
        title: 'Brent vs WTI Futures Performance Comparison',
        content: `**Performance Comparison (30-Day Period)**

**Brent Crude:**
• Current Price: $82.30/bbl
• 30-Day Change: +3.2%
• 30-Day High: $84.15/bbl
• 30-Day Low: $79.20/bbl
• Average Volume: 450K contracts/day

**WTI Crude:**
• Current Price: $78.45/bbl
• 30-Day Change: +2.8%
• 30-Day High: $80.20/bbl
• 30-Day Low: $75.80/bbl
• Average Volume: 520K contracts/day

**Spread Analysis:**
• Current Spread: $3.85/bbl (Brent premium)
• 30-Day Average Spread: $3.60/bbl
• Spread Trend: Widening slightly

**Key Differences:**
1. **Geographic Focus:** Brent reflects global markets, WTI reflects US market
2. **Quality:** Brent is slightly lighter and sweeter
3. **Liquidity:** Both are highly liquid, with WTI showing slightly higher volume
4. **Volatility:** Brent has shown slightly higher volatility (0.8% vs 0.7%)

**Trading Implications:**
The spread is within normal historical ranges. Consider spread trading opportunities if the spread moves beyond $4.50/bbl.`
    },
    'european-gas-storage': {
        title: 'European Gas Storage Levels - Report Summary',
        content: `**European Gas Storage Report - Current Status**

**Overall Storage Levels:**
• Current Fill Level: 68.5% (as of latest report)
• Target Level: 90% by November 1st
• Days of Supply: ~85 days at current consumption rates

**Country Breakdown:**
• Germany: 72% full (2.1 TWh)
• France: 65% full (1.4 TWh)
• Italy: 70% full (1.8 TWh)
• Netherlands: 75% full (1.2 TWh)
• Spain: 60% full (0.9 TWh)

**Key Insights:**
1. Storage levels are above the 5-year average for this time of year
2. Injection rates have slowed due to higher spot prices
3. LNG imports remain strong, supporting storage refill
4. Weather forecasts suggest normal winter demand patterns

**Risk Factors:**
• Potential supply disruptions from key pipeline routes
• Unusually cold winter could deplete storage faster
• Competition for LNG cargoes from Asian markets

**Recommendation:**
Monitor weekly storage reports closely. Current levels are healthy but require continued monitoring as we approach winter.`
    }
};

// Initialize Application
function init() {
    setupEventListeners();
    setupFilterSections();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const navId = item.dataset.nav;
            setActiveNav(navId);
        });
    });

    // Query cards
    const queryCards = document.querySelectorAll('.query-card');
    queryCards.forEach(card => {
        card.addEventListener('click', () => {
            const queryId = card.dataset.query;
            handleQuery(queryId);
        });
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    const searchSubmit = document.getElementById('searchSubmit');

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    searchSubmit.addEventListener('click', () => {
        handleSearch();
    });

    // Checkboxes
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const source = e.target.dataset.source;
            appState.dataSources[source] = e.target.checked;
        });
    });

    // Radio buttons
    const radios = document.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            appState.commodityType = e.target.value;
        });
    });
}

// Setup Filter Sections (Collapsible)
function setupFilterSections() {
    const filterHeaders = document.querySelectorAll('.filter-header');
    
    filterHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const section = header.dataset.section;
            const content = document.getElementById(`${section}-content`);
            const filterSection = header.closest('.filter-section');
            
            if (content.classList.contains('collapsed')) {
                content.classList.remove('collapsed');
                filterSection.classList.add('active');
            } else {
                content.classList.add('collapsed');
                filterSection.classList.remove('active');
            }
        });
    });
}

// Set Active Navigation
function setActiveNav(navId) {
    appState.activeNav = navId;
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.dataset.nav === navId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Handle Query from Card
function handleQuery(queryId) {
    appState.currentQuery = queryId;
    
    // Update search input
    const searchInput = document.getElementById('searchInput');
    const queryCard = document.querySelector(`[data-query="${queryId}"]`);
    const queryText = queryCard.querySelector('.query-card-title').textContent;
    searchInput.value = queryText;
    
    // Show AI response
    showAIResponse(queryId);
}

// Handle Search
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        return;
    }
    
    // Simulate AI processing
    showLoadingState();
    
    // Simulate API delay
    setTimeout(() => {
        // Check if it matches a predefined query
        let matchedQuery = null;
        for (const [key, response] of Object.entries(aiResponses)) {
            if (query.toLowerCase().includes(key.replace(/-/g, ' ')) || 
                query.toLowerCase().includes(response.title.toLowerCase().substring(0, 20))) {
                matchedQuery = key;
                break;
            }
        }
        
        if (matchedQuery) {
            showAIResponse(matchedQuery);
        } else {
            showCustomResponse(query);
        }
    }, 1500);
}

// Show AI Response
function showAIResponse(queryId) {
    const response = aiResponses[queryId];
    if (!response) return;
    
    const summaryContent = document.getElementById('aiSummaryContent');
    summaryContent.innerHTML = `
        <div class="ai-summary-result">
            <strong style="display: block; margin-bottom: 12px; font-size: 16px;">${response.title}</strong>
            ${formatResponse(response.content)}
        </div>
    `;
}

// Show Custom Response
function showCustomResponse(query) {
    const summaryContent = document.getElementById('aiSummaryContent');
    summaryContent.innerHTML = `
        <div class="ai-summary-result">
            <strong style="display: block; margin-bottom: 12px;">Query: "${query}"</strong>
            <p>Based on your query, here's what I found:</p>
            <br>
            <p>I've analyzed the available data sources (${getActiveDataSources()}) for ${getCommodityTypeLabel()} and found relevant information.</p>
            <br>
            <p><strong>Key Insights:</strong></p>
            <ul style="margin-left: 20px; margin-top: 8px;">
                <li>Market data shows moderate volatility in recent trading sessions</li>
                <li>Current trends align with historical patterns for this time of year</li>
                <li>Recommend monitoring key support and resistance levels</li>
            </ul>
            <br>
            <p><em>Note: This is a demo response. In production, this would be generated by AI based on real-time data analysis.</em></p>
        </div>
    `;
}

// Format Response Text
function formatResponse(text) {
    // Convert markdown-style formatting to HTML
    let formatted = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/^•\s+(.*)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/s, '<ul style="margin-left: 20px; margin-top: 8px;">$1</ul>')
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
    
    return formatted;
}

// Show Loading State
function showLoadingState() {
    const summaryContent = document.getElementById('aiSummaryContent');
    summaryContent.innerHTML = `
        <div class="ai-summary-placeholder loading">
            Processing your query... Analyzing market data, reports, and news sources.
        </div>
    `;
}

// Get Active Data Sources
function getActiveDataSources() {
    const active = [];
    if (appState.dataSources['market-data']) active.push('Market Data');
    if (appState.dataSources['internal-reports']) active.push('Internal Reports');
    if (appState.dataSources['news']) active.push('News');
    return active.join(', ') || 'No sources';
}

// Get Commodity Type Label
function getCommodityTypeLabel() {
    const labels = {
        'all': 'all commodities',
        'crude-oil': 'Crude Oil',
        'natural-gas': 'Natural Gas',
        'electricity': 'Electricity',
        'carbon-credits': 'Carbon Credits'
    };
    return labels[appState.commodityType] || 'all commodities';
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
