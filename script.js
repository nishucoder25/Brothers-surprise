const btn = document.getElementById('trigger-btn');
    const mainUi = document.getElementById('main-ui');
    const logBox = document.getElementById('runtime-logs');
    const headerStatus = document.getElementById('global-status');
    const revealScreen = document.getElementById('reveal-screen');
    const gridContainer = document.getElementById('grid-canvas');
    
    const decryptTrigger = document.getElementById('decrypt-trigger');
    const headerTitle = document.getElementById('header-title');
    const scrollingTextDiv = document.getElementById('scrolling-text');
    const textCursor = document.getElementById('text-cursor');
    const heartContainer = document.getElementById('heart-container');
    const canvas = document.getElementById('matrix-bg');
    const ctx = canvas.getContext('2d');

    const metrics = [
        document.getElementById('m1'), document.getElementById('m2'),
        document.getElementById('m3'), document.getElementById('m4'),
        document.getElementById('m5'), document.getElementById('m6')
    ];

    const fullMessageText = `I know you spend your days building complex microservices, designing databases, and fixing hidden bugs that no one else ever sees. But even if the rest of the world doesn't realize how much work goes on behind the scenes, I do.\n\nJust like the code you write, you are the rock-solid background architecture of our family. Thank you for always handling the heavy lifting, giving the best advice, and being someone I can completely rely on.\n\nYou're an incredible engineer, but an even better brother.`;

    setInterval(() => {
        if(btn.style.display !== 'none') {
            metrics[0].innerText = (10 + Math.floor(Math.random() * 8)) + "ms";
            if (Math.random() > 0.7) {
                metrics[2].innerText = (98 + (Math.random() * 1.5)).toFixed(1) + "% Hit";
            }
        }
    }, 1200);

    btn.addEventListener('click', () => {
        btn.style.display = 'none';
        beginDataMeltdown();
    });

    function beginDataMeltdown() {
        const dataChaosEvents = [
            { txt: "[LOAD] Flooding API Gateway with 100k distributed queries...", run: () => { metrics[0].innerText = "2,491ms ERROR"; } },
            { txt: "[AUTH] Cryptographic verification keys timing out on token logic...", run: () => { metrics[1].innerText = "502 Unauth"; } },
            { txt: "[CACHE] Out of Memory exception (OOM) triggered inside Redis cache...", run: () => { metrics[2].innerText = "0.0% FATAL"; } },
            { txt: "[QUEUE] Thread pool starvation locked message distribution queues...", run: () => { metrics[3].innerText = "88,294 Back"; } },
            { txt: "[DB] Deadlocks detected across metadata schemas. Dropping write socket pools...", run: () => { metrics[4].innerText = "DEADLOCK"; } },
            { txt: "[CLUSTER] Node architecture failure cascading. Closing socket clusters...", run: () => { 
                metrics[5].innerText = "NODE CRASH"; 
                gridContainer.classList.add('subtle-glitch');
                headerStatus.innerText = "CLUSTER CRITICAL WARNING: LOGIC LAYER CORRUPTING";
                headerStatus.style.background = "rgba(248,81,73,0.2)";
                headerStatus.style.color = "#ff7b72";
                
                document.querySelectorAll('svg.connections path').forEach(path => {
                    path.style.stroke = '#f85149';
                    path.style.strokeWidth = '3px';
                });
                document.querySelectorAll('.indicator').forEach(i => i.style.backgroundColor = '#f85149');
            }},
            { txt: "[FATAL] BACKEND NETWORK DEGRADED. INITIALIZING HEARTBEAT SAFEGUARD...", run: () => {} }
        ];

        let index = 0;
        function processNextEvent() {
            if (index < dataChaosEvents.length) {
                logBox.innerHTML += `<br><span style="color:${index >= 5 ? '#ff7b72' : '#f0f6fc'}">${dataChaosEvents[index].txt}</span>`;
                logBox.scrollTop = logBox.scrollHeight;
                dataChaosEvents[index].run();
                index++;
                setTimeout(processNextEvent, 600);
            } else {
                setTimeout(triggerHeartfeltReveal, 600);
            }
        }
        processNextEvent();
    }

    function triggerHeartfeltReveal() {
        mainUi.style.display = 'none';
        document.querySelector('header').style.display = 'none';
        revealScreen.classList.add('active');
        initMatrixStrings(); // Boot code matrix animation engine
    }

    decryptTrigger.addEventListener('click', () => {
        decryptTrigger.style.display = 'none';
        headerTitle.style.display = 'block';
        textCursor.style.display = 'inline-block';
        setTimeout(startTypewriter, 200);
    });

    let charIndex = 0;
    function startTypewriter() {
        if (charIndex < fullMessageText.length) {
            if (fullMessageText.substr(charIndex, 2) === "\n\n") {
                scrollingTextDiv.innerHTML += "<br><br>";
                charIndex += 2;
            } else if (fullMessageText.charAt(charIndex) === "\n") {
                scrollingTextDiv.innerHTML += "<br>";
                charIndex++;
            } else {
                scrollingTextDiv.innerHTML += fullMessageText.charAt(charIndex);
                charIndex++;
            }
            setTimeout(startTypewriter, 30);
        } else {
            textCursor.style.display = 'none';
            heartContainer.style.display = 'block';
        }
    }

    // Moving Background Strings Logic Matrix System
    let matrixInterval;
    function initMatrixStrings() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const alphabet = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>///_+=--*&^%$#@!";
        const fontSize = 14;
        const columns = canvas.width / fontSize;

        const rainDrops = [];
        for (let x = 0; x < columns; x++) {
            rainDrops[x] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(2, 6, 23, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#1fef3e';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < rainDrops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

                if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    rainDrops[i] = 0;
                }
                rainDrops[i]++;
            }
        }
        matrixInterval = setInterval(drawMatrix, 30);
    }

    window.addEventListener('resize', () => {
        if (revealScreen.classList.contains('active')) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        calculateVectorPaths();
    });

    function calculateVectorPaths() {
        const n1Box = document.getElementById('n1').getBoundingClientRect();
        const n3Box = document.getElementById('n3').getBoundingClientRect();
        const n4Box = document.getElementById('n4').getBoundingClientRect();
        const grid = document.getElementById('grid-canvas').getBoundingClientRect();

        const x1 = (n1Box.left + n1Box.right)/2 - grid.left;
        const x2 = (document.getElementById('n2').getBoundingClientRect().left + document.getElementById('n2').getBoundingClientRect().right)/2 - grid.left;
        const x3 = (n3Box.left + n3Box.right)/2 - grid.left;
        
        const y1 = (n1Box.top + n1Box.bottom)/2 - grid.top;
        const y2 = (n4Box.top + n4Box.bottom)/2 - grid.top;

        document.getElementById('p1').setAttribute('d', `M ${x1} ${y1} H ${x3}`);
        document.getElementById('p2').setAttribute('d', `M ${x1} ${y2} H ${x3}`);
        document.getElementById('p3').setAttribute('d', `M ${x1} ${y1} V ${y2}`);
        document.getElementById('p4').setAttribute('d', `M ${x2} ${y1} V ${y2}`);
        document.getElementById('p5').setAttribute('d', `M ${x3} ${y1} V ${y2}`);
    }

    window.addEventListener('load', calculateVectorPaths);