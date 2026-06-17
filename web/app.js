/**
 * Starbucks Taiwan - Client Logic Engine
 * Author: Antigravity Agent
 * Date: 2026-06-17
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SPA View Router
    // ==========================================
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    const viewSections = document.querySelectorAll('.view-section');
    const header = document.getElementById('main-header');

    function switchView(targetViewId) {
        // Find section element
        const targetSection = document.getElementById(targetViewId);
        if (!targetSection) return;

        // Update active class on nav
        navItems.forEach(item => {
            if (item.getAttribute('data-view') === targetViewId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Toggle sections with a smooth animation
        viewSections.forEach(section => {
            if (section.id === targetViewId) {
                section.style.display = 'block';
                // Trigger reflow to run transition
                section.offsetHeight;
                section.classList.add('active');
            } else {
                section.classList.remove('active');
                section.style.display = 'none';
            }
        });

        // Close mobile menu if open
        const mobileMenu = document.getElementById('nav-menu');
        if (mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }

        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Bind navigation clicks
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');
            switchView(targetView);
        });
    });

    // Logo brand navigation back to Home
    document.getElementById('nav-brand-logo').addEventListener('click', (e) => {
        e.preventDefault();
        switchView('home-view');
    });

    // Home buttons view redirects
    document.getElementById('btn-explore-menu').addEventListener('click', function() {
        switchView(this.getAttribute('data-target'));
    });
    document.getElementById('btn-find-stores').addEventListener('click', function() {
        switchView(this.getAttribute('data-target'));
    });
    document.getElementById('btn-goto-sourcing').addEventListener('click', function() {
        switchView(this.getAttribute('data-target'));
        // Scroll to sourcing
        setTimeout(() => {
            const el = document.querySelector('.craft-cards-grid');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 600);
    });

    // Header scroll background change
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Footer Links Navigation (SPA Support)
    const footerLinks = document.querySelectorAll('.footer-anchor-link');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.getAttribute('data-view');
            const scrollId = link.getAttribute('data-scroll');
            
            switchView(view);

            if (scrollId) {
                setTimeout(() => {
                    const element = document.getElementById(scrollId);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 600);
            }
        });
    });


    // ==========================================
    // 2. Mobile Responsive Nav Menu Toggle
    // ==========================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });


    // ==========================================
    // 3. Logo Evolution Slider (About Us)
    // ==========================================
    const logoTabs = document.querySelectorAll('.logo-tab-btn');
    const logoStages = document.querySelectorAll('.logo-stage');

    logoTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetStageId = `logo-stage-${tab.getAttribute('data-stage')}`;
            
            // Remove active classes
            logoTabs.forEach(t => t.classList.remove('active'));
            logoStages.forEach(s => s.classList.remove('active'));

            // Set active
            tab.classList.add('active');
            document.getElementById(targetStageId).classList.add('active');
        });
    });


    // ==========================================
    // 4. Menu Category Filtering (Menu & Craft)
    // ==========================================
    const menuFilters = document.querySelectorAll('.menu-filter-btn');
    const menuCards = document.querySelectorAll('.menu-item-card');

    menuFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');

            // Active Class Toggle
            menuFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Card Filtering
            menuCards.forEach(card => {
                const cardCat = card.getAttribute('data-cat');
                if (category === 'all' || cardCat === category) {
                    card.style.display = 'flex';
                    // Animation delay for layout transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    // ==========================================
    // 5. Interactive Drink Customizer
    // ==========================================
    const customizerState = {
        drink: 'Espresso',
        liquidColor: '#4e3629',
        size: 'grande',
        sizeDesc: '大杯 (Grande, 16oz)',
        decaf: false,
        milk: 'Whole',
        milkClass: 'milk-whole',
        milkDesc: '正常鮮奶',
        ice: 'Regular',
        iceCubes: 5,
        iceDesc: '正常冰',
        foam: 'Regular',
        foamClass: 'regular',
        foamDesc: '正常奶泡'
    };

    // DOM Elements for customizer
    const renderCup = document.getElementById('render-cup');
    const renderLiquid = document.getElementById('render-liquid');
    const renderFoam = document.getElementById('render-foam');
    const renderIce = document.getElementById('render-ice');
    const decafIndicator = document.getElementById('decaf-indicator');
    const receiptCode = document.getElementById('receipt-code');
    const receiptSummary = document.getElementById('receipt-summary');

    // Option Button Groups
    const drinkChips = document.querySelectorAll('#btn-group-drink .btn-chip');
    const sizeChips = document.querySelectorAll('#btn-group-size .btn-chip');
    const decafChips = document.querySelectorAll('#btn-group-decaf .btn-chip');
    const milkChips = document.querySelectorAll('#btn-group-milk .btn-chip');
    const iceChips = document.querySelectorAll('#btn-group-ice .btn-chip');
    const foamChips = document.querySelectorAll('#btn-group-foam .btn-chip');

    // Update Customizer Visuals & Codes
    function updateCustomizer() {
        // 1. Update Cup Size Classes
        renderCup.className = 'cup-container ' + customizerState.size;

        // 2. Update Liquid Base Color & Milk Overlays
        renderLiquid.style.backgroundColor = customizerState.liquidColor;
        
        // Remove all previous milk classes and add current
        renderLiquid.className = 'cup-liquid';
        if (customizerState.drink === 'Espresso' || customizerState.drink === 'Teavana') {
            renderLiquid.classList.add(customizerState.milkClass);
        }

        // 3. Decaf Indicator Display
        if (customizerState.decaf) {
            decafIndicator.classList.add('active');
            decafIndicator.textContent = '低咖啡因 DECAF ON';
        } else {
            decafIndicator.classList.remove('active');
            decafIndicator.textContent = '一般咖啡因 DECAF OFF';
        }

        // 4. Ice Cubes Render
        if (customizerState.ice !== 'None' && customizerState.drink !== 'Teavana' && customizerState.drink !== 'Espresso' || customizerState.ice !== 'None') {
            renderIce.classList.add('active');
            // Empty and add cubes based on state
            renderIce.innerHTML = '';
            for (let i = 0; i < customizerState.iceCubes; i++) {
                const cube = document.createElement('div');
                cube.className = 'ice-cube';
                renderIce.appendChild(cube);
            }
        } else {
            renderIce.classList.remove('active');
            renderIce.innerHTML = '';
        }

        // 5. Foam thickness layer
        renderFoam.className = 'cup-foam-layer ' + customizerState.foamClass;
        if (customizerState.drink === 'Teavana' || customizerState.drink === 'Espresso') {
            renderFoam.style.display = 'block';
        } else {
            renderFoam.style.display = 'none'; // No foam for ice tea/coldbrew
        }

        // 6. Generate Receipt Codes
        const sizeAbbr = {
            short: 'Sh',
            tall: 'Tl',
            grande: 'Gr',
            venti: 'Vt'
        }[customizerState.size];

        const decafPart = customizerState.decaf ? 'Decaf' : 'Reg';
        const codeText = `${sizeAbbr} · ${decafPart} · ${customizerState.drink} · ${customizerState.milk} · Ice-${customizerState.ice} · Foam-${customizerState.foam}`;
        receiptCode.textContent = codeText;

        // Detail Summary Text
        const summaryText = `${customizerState.sizeDesc} · ${customizerState.decaf ? '低咖啡因' : '一般咖啡因'} · ${customizerState.milkDesc} · ${customizerState.iceDesc} · ${customizerState.foamDesc}`;
        receiptSummary.textContent = summaryText;
    }

    // Event Bindings for customization chips
    drinkChips.forEach(chip => {
        chip.addEventListener('click', () => {
            drinkChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.drink = chip.getAttribute('data-drink');
            customizerState.liquidColor = chip.getAttribute('data-liquid');
            updateCustomizer();
        });
    });

    sizeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            sizeChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.size = chip.getAttribute('data-size');
            customizerState.sizeDesc = chip.getAttribute('data-desc');
            updateCustomizer();
        });
    });

    decafChips.forEach(chip => {
        chip.addEventListener('click', () => {
            decafChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.decaf = chip.getAttribute('data-decaf') === 'true';
            updateCustomizer();
        });
    });

    milkChips.forEach(chip => {
        chip.addEventListener('click', () => {
            milkChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.milk = chip.getAttribute('data-milk');
            customizerState.milkClass = chip.getAttribute('data-class');
            customizerState.milkDesc = chip.textContent;
            updateCustomizer();
        });
    });

    iceChips.forEach(chip => {
        chip.addEventListener('click', () => {
            iceChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.ice = chip.getAttribute('data-ice');
            customizerState.iceCubes = parseInt(chip.getAttribute('data-cubes'));
            customizerState.iceDesc = chip.textContent;
            updateCustomizer();
        });
    });

    foamChips.forEach(chip => {
        chip.addEventListener('click', () => {
            foamChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            customizerState.foam = chip.getAttribute('data-foam');
            customizerState.foamClass = chip.getAttribute('data-class');
            customizerState.foamDesc = chip.textContent;
            updateCustomizer();
        });
    });

    // Hook Menu Cards Customize buttons
    const customizeButtons = document.querySelectorAll('.btn-customize-drink');
    customizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const drinkName = btn.getAttribute('data-name');
            const baseType = btn.getAttribute('data-base');

            // Scroll view to menu-view (if not already active)
            switchView('menu-view');

            // Map base types to simulator inputs
            let drinkKey = 'Espresso';
            let liquidColor = '#4e3629';
            if (baseType === 'coffee' || baseType === 'matcha' || baseType === 'hojicha') {
                drinkKey = 'Espresso';
                liquidColor = baseType === 'matcha' ? '#a7c957' : (baseType === 'hojicha' ? '#bc4749' : '#4e3629');
            } else if (baseType === 'coldbrew') {
                drinkKey = 'ColdBrew';
                liquidColor = '#201510';
            } else if (baseType === 'refreshers') {
                drinkKey = 'Refreshers';
                liquidColor = '#ffaaa6';
            } else if (baseType === 'frappuccino') {
                drinkKey = 'ColdBrew'; // Uses blended base
                liquidColor = '#d4a373';
            }

            // Programmatically click target base chip
            const targetChip = Array.from(drinkChips).find(c => c.getAttribute('data-drink') === drinkKey);
            if (targetChip) {
                targetChip.click();
                if (baseType === 'matcha' || baseType === 'hojicha') {
                    customizerState.liquidColor = liquidColor;
                }
            }

            // Scroll customizer into view smoothly
            setTimeout(() => {
                const simulatorEl = document.getElementById('customizer-section');
                if (simulatorEl) {
                    simulatorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);
        });
    });

    // Initialize customizer elements
    updateCustomizer();


    // ==========================================
    // 6. Interactive Special Store Guide (Taiwan)
    // ==========================================
    const storeDetails = {
        xinfeng: {
            name: '新竹新豐門市',
            tag: '歷史建築門市 / 鐵道情懷',
            address: '地址：新竹縣新豐鄉新興路183號 (台鐵新豐舊站)',
            phone: '電話：03-5571781',
            desc: '全台首間改建自台鐵舊站址的星巴克門市。整體外觀完整保留了舊火車站的復古站體風貌，外牆呈現磚紅色，當火車緩緩駛過，坐在窗邊的顧客一邊品嚐著咖啡，一邊聽著規律的鐵軌聲，能感受到獨特的時間流逝與浪漫情懷。',
            type: 'historic',
            icon1: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
            icon2: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>'
        },
        matsu: {
            name: '馬祖門市',
            tag: '特色建築門市 / 最北門市',
            address: '地址：連江縣南竿鄉福澳村8鄰143-1號',
            phone: '電話：08-3626259',
            desc: '位於馬祖南竿福澳港旁，是星巴克在台灣最北端的門市。建築外觀以白冷調幾何積木堆疊，呼應閩東石屋聚落與戰地坑道意象，門市內外可俯瞰優美海景，並設置精品典藏吧台提供細緻手沖服務。',
            type: 'reserve',
            icon1: '<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
            icon2: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>'
        },
        toucheng: {
            name: '宜蘭頭城門市',
            tag: '摩登典藏門市 / 得來速車道 / 500店紀錄',
            address: '地址：宜蘭縣頭城鎮青雲路三段396號',
            phone: '電話：03-9776510',
            desc: '全台首間呈現遊艇造型的特大型門市，外觀雪白流線，體現乘風破浪之姿。室內空間融入高雅山海意象，並設有專屬得來速 DT 車道與精品 Reserve 吧台，提供顧客雙重咖啡饗宴，更作為全台第 500 間門市的重大里程碑。',
            type: 'dt',
            icon1: '<path d="M19 13v6c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-6c0-1.1.9-2 2-2h12c1.1 0 2 .9 2 2zM5 5h12v6H5V5z"/>',
            icon2: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>'
        },
        penghu: {
            name: '澎湖喜來登門市',
            tag: '歷史建築門市 / 摩登典藏',
            address: '地址：澎湖縣馬公市新店路197號 (澎湖福朋喜來登酒店1F)',
            phone: '電話：06-9268068',
            desc: '與五星級福朋喜來登酒店合作。門市整體設計融合澎湖玄武岩自然風情與海洋波浪藍調，空間開闊宏偉。提供極致手沖藝能，是離島精品典藏地標，為造訪澎湖的遊客帶來極致享受。',
            type: 'historic',
            icon1: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
            icon2: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>'
        }
    };

    const mapHotspots = document.querySelectorAll('.map-hotspot');
    const storeTabs = document.querySelectorAll('.store-tab-btn');
    const storeCard = document.getElementById('store-detail-card');
    const storeTag = document.getElementById('store-detail-tag');
    const storeName = document.getElementById('store-detail-name');
    const storeAddress = document.getElementById('store-detail-address');
    const storePhone = document.getElementById('store-detail-phone');
    const storeDesc = document.getElementById('store-detail-desc');
    const storeThumbnails = document.querySelectorAll('.gallery-thumbnail svg');

    // Trigger details render
    function showStoreDetails(storeId) {
        const store = storeDetails[storeId];
        if (!store) return;

        // Apply active class to map hotspot
        mapHotspots.forEach(hotspot => {
            if (hotspot.getAttribute('data-store') === storeId) {
                hotspot.classList.add('active');
            } else {
                hotspot.classList.remove('active');
            }
        });

        // Trigger animation reset
        storeCard.style.animation = 'none';
        storeCard.offsetHeight; // Reflow
        storeCard.style.animation = 'fadeIn 0.4s ease-out';

        // Set Details Text
        storeTag.textContent = store.tag;
        storeName.textContent = store.name;
        storeAddress.textContent = store.address;
        storePhone.textContent = store.phone;
        storeDesc.textContent = store.desc;

        // Set icons/thumbnails
        if (storeThumbnails[0]) storeThumbnails[0].innerHTML = store.icon1;
        if (storeThumbnails[1]) storeThumbnails[1].innerHTML = store.icon2;
    }

    // Hotspots clicking
    mapHotspots.forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const storeId = hotspot.getAttribute('data-store');
            showStoreDetails(storeId);
        });
    });

    // Store Filtering Tabs
    storeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const type = tab.getAttribute('data-type');

            storeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            let firstMatch = null;

            // Map and hotspot filtering
            mapHotspots.forEach(hotspot => {
                const storeId = hotspot.getAttribute('data-store');
                const store = storeDetails[storeId];
                
                // Determine if matches filter
                const isMatch = (type === 'all' || store.type === type || 
                                 (type === 'historic' && store.type === 'historic') ||
                                 (type === 'reserve' && (storeId === 'toucheng' || storeId === 'matsu' || storeId === 'penghu'))); // reserve stores matching

                if (isMatch) {
                    hotspot.style.display = 'block';
                    if (!firstMatch) firstMatch = storeId;
                } else {
                    hotspot.style.display = 'none';
                }
            });

            // Automatically select first matching store details
            if (firstMatch) {
                showStoreDetails(firstMatch);
            }
        });
    });


    // ==========================================
    // 7. Gold Star Rewards Calculator
    // ==========================================
    const calcSlider = document.getElementById('calc-spend-slider');
    const calcSpendTxt = document.getElementById('calc-spend-txt');
    const calcStarsTxt = document.getElementById('calc-stars-txt');
    const calcProgressFill = document.getElementById('calc-progress-fill');
    const calcTierStatus = document.getElementById('calc-tier-status');

    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function calculateStars() {
        const spend = parseInt(calcSlider.value);
        // Calculate: NTD 35 = 1 star
        const stars = Math.floor(spend / 35);

        // Update labels
        calcSpendTxt.textContent = formatNumber(spend);
        calcStarsTxt.innerHTML = `${stars} <span>★</span>`;

        // Progress bar percentage: max is Gold (168 stars)
        const progressPercentage = Math.min((stars / 168) * 100, 100);
        calcProgressFill.style.width = `${progressPercentage}%`;

        // Update Membership Tiers & Rewards
        let tierHTML = '';
        if (stars < 66) {
            // Welcome Level
            tierHTML = `
                <strong>當前等級：新星級會員 (Welcome Level)</strong><br>
                <span>已解鎖：專屬隨行卡儲值功能，每一次消費即可開始累積金星。距離升級至「綠星級」還差 ${66 - stars} 顆星！</span>
            `;
        } else if (stars < 168) {
            // Green Level
            tierHTML = `
                <strong>當前等級：綠星級會員 (Green Level)</strong><br>
                <span>已解鎖：享有新品搶先嚐鮮、生日好禮（免費中杯飲品一杯）以及專屬買一送一優惠券！距離升級至「金星級」還差 ${168 - stars} 顆星！</span>
            `;
        } else {
            // Gold Level
            tierHTML = `
                <strong style="color: var(--sb-gold-dark);">★ 當前等級：金星級尊榮會員 (Gold Level) ★</strong><br>
                <span>已解鎖：專屬金星隨行卡、每累積 35 顆星即可兌換 NT$120 經典飲品/糕點、金星禮專屬回饋及星星自由轉贈家人功能！</span>
            `;
        }
        calcTierStatus.innerHTML = tierHTML;
    }

    calcSlider.addEventListener('input', calculateStars);
    // Initialize calculator values
    calculateStars();


    // ==========================================
    // 8. Transparency Corporate Accordions & Tabs
    // ==========================================
    const transparencyTabs = document.querySelectorAll('.transparency-tab-btn');
    const transparencyContents = document.querySelectorAll('.transparency-content');

    transparencyTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = `transparency-${tab.getAttribute('data-tab')}`;

            transparencyTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            transparencyContents.forEach(c => {
                if (c.id === targetId) {
                    c.classList.add('active');
                } else {
                    c.classList.remove('active');
                }
            });
        });
    });

    // Accordions
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const isOpen = item.classList.contains('active');

            // Close all items in the same group first
            const parentGroup = item.parentElement;
            parentGroup.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-body').style.maxHeight = '0px';
            });

            // If not previously open, open now
            if (!isOpen) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

});
