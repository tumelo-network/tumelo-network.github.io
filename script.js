document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. WEBSITE SCROLL ANIMATIONS
    // =====================================

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show", "active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(
            "section, .project-card, .about-content, " +
            ".certificate-card, .skill-card, " +
            ".contact-content, .section-heading"
        ).forEach((element) => {
            element.classList.add("hidden", "reveal");
            observer.observe(element);
        });
    }

    // =====================================
    // 2. ORIGINAL 50-QUESTION CCNA QUIZ
    // =====================================

    const networkQuestions = [
        {
            question: "What does LAN stand for?",
            answers: ["Large Area Network", "Local Area Network", "Long Access Network", "Linked Area Network"],
            correct: 1,
            explanation: "LAN means Local Area Network, connecting devices within a limited area."
        },
        {
            question: "Which device connects different networks?",
            answers: ["Switch", "Hub", "Router", "Repeater"],
            correct: 2,
            explanation: "A router forwards packets between different networks."
        },
        {
            question: "Which OSI layer is responsible for routing?",
            answers: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"],
            correct: 2,
            explanation: "The Network layer (Layer 3) handles logical addressing and routing."
        },
        {
            question: "What is the default port for HTTPS?",
            answers: ["21", "80", "443", "25"],
            correct: 2,
            explanation: "HTTPS normally uses TCP port 443."
        },
        {
            question: "What does DHCP do?",
            answers: ["Encrypts data", "Assigns IP addresses automatically", "Blocks viruses", "Routes packets"],
            correct: 1,
            explanation: "DHCP automatically provides IP configuration to devices."
        },
        {
            question: "Which command tests network connectivity?",
            answers: ["show vlan", "ping", "copy running-config", "enable"],
            correct: 1,
            explanation: "Ping uses ICMP Echo messages to test connectivity."
        },
        {
            question: "What is the default subnet mask for a Class C network?",
            answers: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.252"],
            correct: 2,
            explanation: "The traditional Class C default mask is /24."
        },
        {
            question: "Which protocol translates domain names into IP addresses?",
            answers: ["FTP", "DNS", "SMTP", "SSH"],
            correct: 1,
            explanation: "DNS translates domain names into IP addresses."
        },
        {
            question: "What does VLAN stand for?",
            answers: ["Virtual Local Area Network", "Variable LAN", "Virtual Link Access Network", "Verified Local Access Network"],
            correct: 0,
            explanation: "A VLAN logically separates devices into different Layer 2 networks."
        },
        {
            question: "Which command displays interface IP addresses and status?",
            answers: ["show ip interface brief", "show version", "show vlan", "show startup-config"],
            correct: 0,
            explanation: "This command gives a quick overview of interface IP addresses and status."
        },
        {
            question: "Which OSI layer provides end-to-end transport?",
            answers: ["Physical", "Network", "Transport", "Data Link"],
            correct: 2,
            explanation: "Layer 4 is responsible for end-to-end transport services."
        },
        {
            question: "What is the full form of TCP?",
            answers: ["Transfer Control Protocol", "Transmission Control Protocol", "Technical Communication Protocol", "Transport Connection Process"],
            correct: 1,
            explanation: "TCP stands for Transmission Control Protocol."
        },
        {
            question: "Which protocol is connectionless?",
            answers: ["TCP", "UDP", "SSH", "HTTPS"],
            correct: 1,
            explanation: "UDP sends datagrams without establishing a connection."
        },
        {
            question: "What is the purpose of ARP?",
            answers: ["Find a MAC address from an IPv4 address", "Assign IP addresses", "Encrypt traffic", "Resolve domain names"],
            correct: 0,
            explanation: "ARP discovers the MAC address associated with an IPv4 address on a local network."
        },
        {
            question: "Which command displays the routing table on Cisco IOS?",
            answers: ["show interfaces", "show ip route", "show vlan brief", "show history"],
            correct: 1,
            explanation: "show ip route displays the IPv4 routing table."
        },
        {
            question: "What does OSPF stand for?",
            answers: ["Open Shortest Path First", "Optimal System Path Forwarding", "Open Secure Protocol Framework", "Online Shortest Path Forwarding"],
            correct: 0,
            explanation: "OSPF is a link-state routing protocol."
        },
        {
            question: "Which routing algorithm does OSPF use?",
            answers: ["Bellman-Ford", "Dijkstra SPF", "Round Robin", "Distance Vector"],
            correct: 1,
            explanation: "OSPF uses Dijkstra's Shortest Path First algorithm."
        },
        {
            question: "Which OSPF area is the backbone area?",
            answers: ["Area 1", "Area 2", "Area 10", "Area 0"],
            correct: 3,
            explanation: "Area 0 is the OSPF backbone area."
        },
        {
            question: "What does RIP use as its routing metric?",
            answers: ["Bandwidth", "Delay", "Hop count", "Cost"],
            correct: 2,
            explanation: "RIP uses hop count, with a maximum usable distance of 15 hops."
        },
        {
            question: "What is the maximum hop count supported by RIP?",
            answers: ["10", "15", "16", "255"],
            correct: 1,
            explanation: "15 is the maximum reachable hop count. A metric of 16 means unreachable."
        },
        {
            question: "What does EIGRP stand for?",
            answers: ["Enhanced Interior Gateway Routing Protocol", "External Internet Gateway Routing Protocol", "Enhanced Internal Global Routing Process", "Extended Internet Gateway Protocol"],
            correct: 0,
            explanation: "EIGRP is an advanced distance-vector routing protocol."
        },
        {
            question: "What does HSRP provide?",
            answers: ["DNS resolution", "First-hop redundancy", "VLAN creation", "File transfer"],
            correct: 1,
            explanation: "HSRP provides default gateway redundancy."
        },
        {
            question: "What is the purpose of a default gateway?",
            answers: ["Connect to another network", "Assign MAC addresses", "Store files", "Block all traffic"],
            correct: 0,
            explanation: "A default gateway forwards traffic destined for other networks."
        },
        {
            question: "Which device primarily operates at OSI Layer 2?",
            answers: ["Router", "Traditional Ethernet switch", "Firewall only", "Modem"],
            correct: 1,
            explanation: "A traditional Layer 2 switch forwards frames using MAC addresses."
        },
        {
            question: "What does MAC stand for?",
            answers: ["Media Access Control", "Main Access Connection", "Multiple Address Control", "Managed Access Communication"],
            correct: 0,
            explanation: "MAC means Media Access Control."
        },
        {
            question: "How many bits are in an IPv4 address?",
            answers: ["16", "32", "64", "128"],
            correct: 1,
            explanation: "IPv4 addresses contain 32 bits."
        },
        {
            question: "How many bits are in an IPv6 address?",
            answers: ["32", "64", "96", "128"],
            correct: 3,
            explanation: "IPv6 addresses contain 128 bits."
        },
        {
            question: "What does /24 represent in CIDR notation?",
            answers: ["24 host bits", "24 network bits", "24 available hosts", "24 subnets"],
            correct: 1,
            explanation: "/24 means the first 24 bits represent the network prefix."
        },
        {
            question: "Which subnet mask represents /26?",
            answers: ["255.255.255.0", "255.255.255.128", "255.255.255.192", "255.255.255.224"],
            correct: 2,
            explanation: "/26 corresponds to 255.255.255.192."
        },
        {
            question: "How many usable host addresses are in a typical /24 IPv4 subnet?",
            answers: ["254", "256", "128", "512"],
            correct: 0,
            explanation: "A /24 has 256 total addresses, normally 254 usable host addresses."
        },
        {
            question: "Which command saves the running configuration to startup configuration?",
            answers: ["reload", "copy running-config startup-config", "erase startup-config", "show running-config"],
            correct: 1,
            explanation: "This command saves the current configuration so it remains after a restart."
        },
        {
            question: "Which command enters privileged EXEC mode?",
            answers: ["configure terminal", "enable", "exit", "login"],
            correct: 1,
            explanation: "The enable command enters privileged EXEC mode."
        },
        {
            question: "Which command enters global configuration mode?",
            answers: ["show running-config", "enable", "configure terminal", "disable"],
            correct: 2,
            explanation: "configure terminal enters global configuration mode."
        },
        {
            question: "What is the purpose of SSH?",
            answers: ["Secure remote access", "Assign IP addresses", "Transfer email", "Resolve MAC addresses"],
            correct: 0,
            explanation: "SSH provides encrypted remote command-line access."
        },
        {
            question: "Which protocol is used to send email?",
            answers: ["SMTP", "FTP", "DHCP", "ARP"],
            correct: 0,
            explanation: "SMTP is used to send email."
        },
        {
            question: "What is the default port for DNS?",
            answers: ["22", "53", "110", "443"],
            correct: 1,
            explanation: "DNS commonly uses port 53 over UDP and TCP."
        },
        {
            question: "What is the purpose of a trunk port?",
            answers: ["Carry traffic for multiple VLANs", "Connect only one PC", "Assign IP addresses", "Disable a switch"],
            correct: 0,
            explanation: "A trunk carries traffic for multiple VLANs between network devices."
        },
        {
            question: "What does STP prevent?",
            answers: ["IP conflicts", "Layer 2 switching loops", "DNS errors", "Password failures"],
            correct: 1,
            explanation: "Spanning Tree Protocol prevents Layer 2 switching loops."
        },
        {
            question: "What does full-duplex communication allow?",
            answers: ["Sending only", "Receiving only", "Sending and receiving simultaneously", "No communication"],
            correct: 2,
            explanation: "Full duplex allows simultaneous transmission and reception."
        },
        {
            question: "Which command displays VLAN information on a Cisco switch?",
            answers: ["show vlan brief", "show ip route", "show clock", "show users"],
            correct: 0,
            explanation: "show vlan brief displays VLANs and their assigned access ports."
        },
        {
            question: "What does ACL stand for?",
            answers: ["Access Control List", "Automatic Connection Link", "Address Configuration Level", "Advanced Communication Layer"],
            correct: 0,
            explanation: "An ACL controls traffic using configured permit and deny rules."
        },
        {
            question: "What is NAT used for?",
            answers: ["Translating IP addresses", "Creating VLANs", "Encrypting passwords", "Preventing all routing"],
            correct: 0,
            explanation: "Network Address Translation translates IP addresses between address spaces."
        },
        {
            question: "Which IPv4 address is the loopback address?",
            answers: ["192.168.1.1", "127.0.0.1", "10.0.0.1", "172.16.0.1"],
            correct: 1,
            explanation: "127.0.0.1 is the commonly used IPv4 loopback address."
        },
        {
            question: "What does AAA stand for in network security?",
            answers: ["Authentication, Authorization, Accounting", "Access, Address, Administration", "Automatic Access Authentication", "Application, Accounting, Access"],
            correct: 0,
            explanation: "AAA manages identity verification, access permissions and activity records."
        },
        {
            question: "What is the main purpose of a loopback interface?",
            answers: ["Provide a logical interface that remains independent of physical interface status", "Connect a PC directly", "Create a physical cable connection", "Assign MAC addresses"],
            correct: 0,
            explanation: "Loopback interfaces are logical interfaces commonly used for stable router identification and testing."
        },
        {
            question: "What does CDP do?",
            answers: ["Discovers directly connected Cisco devices", "Assigns IP addresses", "Encrypts traffic", "Creates VLANs"],
            correct: 0,
            explanation: "Cisco Discovery Protocol discovers information about directly connected Cisco devices."
        },
        {
            question: "Which protocol is commonly used to monitor network devices?",
            answers: ["SNMP", "SMTP", "FTP", "ARP"],
            correct: 0,
            explanation: "SNMP is used to monitor and manage network devices."
        },
        {
            question: "What is the purpose of a wireless access point?",
            answers: ["Connect wireless devices to a network", "Assign domain names", "Replace every router", "Store network configurations"],
            correct: 0,
            explanation: "An access point allows wireless clients to connect to a network."
        },
        {
            question: "Which command shows the Cisco IOS version and device information?",
            answers: ["show version", "show vlan", "show arp", "show ip route"],
            correct: 0,
            explanation: "show version displays IOS version and hardware information."
        },
        {
            question: "What is the purpose of port security on a switch?",
            answers: ["Limit which MAC addresses can use a switch port", "Increase internet speed", "Assign DNS addresses", "Create routing tables"],
            correct: 0,
            explanation: "Port security helps control which devices can connect through a switch port."
        }
    ];

    // =====================================
    // 3. JOB APPLICATION TRACKER
    // =====================================

    const STORAGE_KEY = "tumeloApplications";
    let applications = [];

    try {
        applications = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(applications)) {
            applications = [];
        }
    } catch (error) {
        applications = [];
    }

    function saveApplications() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(applications)
            );
            return true;
        } catch (error) {
            alert("Could not save applications in this browser.");
            return false;
        }
    }

    // =====================================
    // 4. CAREER DASHBOARD
    // =====================================

    function updateCareerDashboard() {
        const total = applications.length;

        const interviews = applications.filter(
            app => app.status === "Interview"
        ).length;

        const successful = applications.filter(
            app => app.status === "Successful"
        ).length;

        const totalElement =
            document.getElementById("total-applications");

        const interviewElement =
            document.getElementById("total-interviews");

        const successfulElement =
            document.getElementById("total-successful");

        if (totalElement) totalElement.textContent = total;
        if (interviewElement) interviewElement.textContent = interviews;
        if (successfulElement) successfulElement.textContent = successful;
    }

    // =====================================
    // 5. DISPLAY APPLICATIONS
    // =====================================

    function displayApplications() {
        const list = document.getElementById("application-list");
        const count = document.getElementById("application-count");

        if (list) {
            list.innerHTML = "";

            applications.forEach((app, index) => {
                const item = document.createElement("div");
                item.className = "application-item";

                const details = document.createElement("p");
                details.textContent = app.company + " | " + app.position;

                const date = document.createElement("p");
                date.textContent = "Date: " + app.date;

                const status = document.createElement("p");
                status.textContent = "Status: " + app.status;

                const remove = document.createElement("button");
                remove.textContent = "Delete";

                remove.onclick = function () {
                    if (confirm("Delete this application?")) {
                        applications.splice(index, 1);
                        if (saveApplications()) {
                            displayApplications();
                        }
                    }
                };

                item.append(details, date, status, remove);
                list.appendChild(item);
            });
        }

        if (count) {
            count.textContent =
                "Total Applications: " + applications.length;
        }

        updateCareerDashboard();
    }

    // =====================================
    // 6. ADD NEW APPLICATION
    // =====================================

    function addApplication() {
        const company = document.getElementById("company");
        const position = document.getElementById("position");
        const date = document.getElementById("application-date");
        const status = document.getElementById("application-status");

        if (!company || !position || !date || !status) return;

        if (!company.value.trim() ||
            !position.value.trim() ||
            !date.value) {
            alert("Please complete all application details.");
            return;
        }

        applications.push({
            company: company.value.trim(),
            position: position.value.trim(),
            date: date.value,
            status: status.value
        });

        if (!saveApplications()) {
            applications.pop();
            return;
        }

        displayApplications();

        company.value = "";
        position.value = "";
        date.value = "";
    }

    window.addApplication = addApplication;

    // =====================================
    // 7. ORIGINAL 50-QUESTION QUIZ ENGINE
    // =====================================

    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const feedbackElement = document.getElementById("feedback");
    const scoreElement = document.getElementById("score");
    const nextButton = document.getElementById("next-question");

    let currentQuestion = 0;
    let quizScore = 0;
    let answered = false;
    let quizFinished = false;

    function loadQuestion() {
        if (!questionElement || !answersElement ||
            !feedbackElement || !scoreElement || !nextButton) {
            console.error("Quiz HTML elements are missing.");
            return;
        }

        const q = networkQuestions[currentQuestion];

        answered = false;
        quizFinished = false;

        questionElement.textContent =
            `Question ${currentQuestion + 1} of ${networkQuestions.length}: ${q.question}`;

        answersElement.innerHTML = "";
        feedbackElement.textContent = "";
        nextButton.disabled = true;
        nextButton.textContent = "Next Question";

        q.answers.forEach((answer, index) => {
            const button = document.createElement("button");

            button.className = "answer-btn";
            button.textContent =
                `${String.fromCharCode(65 + index)}. ${answer}`;

            button.addEventListener("click", () => checkAnswer(index));

            answersElement.appendChild(button);
        });

        scoreElement.textContent =
            `Score: ${quizScore} / ${networkQuestions.length}`;
    }

    function checkAnswer(selectedIndex) {
        if (answered || quizFinished) return;

        answered = true;

        const q = networkQuestions[currentQuestion];
        const buttons = answersElement.querySelectorAll(".answer-btn");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === q.correct) {
                button.style.background = "#245c35";
                button.style.color = "white";
            } else if (index === selectedIndex) {
                button.style.background = "#8b2020";
                button.style.color = "white";
            }
        });

        if (selectedIndex === q.correct) {
            quizScore++;
            feedbackElement.textContent =
                "Correct! " + q.explanation;
        } else {
            feedbackElement.textContent =
                "Not quite. Correct answer: " +
                q.answers[q.correct] + ". " + q.explanation;
        }

        scoreElement.textContent =
            `Score: ${quizScore} / ${networkQuestions.length}`;

        nextButton.disabled = false;

        nextButton.textContent =
            currentQuestion === networkQuestions.length - 1
                ? "See Final Results"
                : "Next Question";
    }

    function nextQuestion() {
        if (!answered || quizFinished) return;

        currentQuestion++;

        if (currentQuestion < networkQuestions.length) {
            loadQuestion();
        } else {
            showFinalResults();
        }
    }

    function showFinalResults() {
        quizFinished = true;

        questionElement.textContent = "Quiz Completed!";
        answersElement.innerHTML = "";

        const percentage = Math.round(
            (quizScore / networkQuestions.length) * 100
        );

        feedbackElement.textContent =
            quizScore >= 40
                ? "Excellent networking knowledge!"
                : quizScore >= 25
                    ? "Good effort! Keep practising."
                    : "Keep studying. You can improve!";

        scoreElement.textContent =
            `Final Score: ${quizScore} / ${networkQuestions.length} (${percentage}%)`;

        nextButton.disabled = false;
        nextButton.textContent = "Try Again";
    }

    function restartQuiz() {
        currentQuestion = 0;
        quizScore = 0;
        answered = false;
        quizFinished = false;

        loadQuestion();
    }

    if (nextButton && networkQuestions.length > 0) {
        nextButton.addEventListener("click", function () {
            if (quizFinished) {
                restartQuiz();
            } else {
                nextQuestion();
            }
        });

        loadQuestion();
    }

    // =====================================
    // 8. INITIALISE CAREER TRACKER
    // =====================================

    displayApplications();

    // =====================================
    // 9. INITIALISE COMMAND LIBRARY
    // =====================================

    if (typeof displayCommands === "function") {
        displayCommands();
    }

    const commandSearch =
        document.getElementById("commandSearch");

    if (commandSearch) {
        commandSearch.addEventListener("input", function () {
            displayCommands(this.value);
        });
    }

});

// =====================================
// 10. IP SUBNET CALCULATOR
// =====================================

function calculateSubnet() {
    const ip = document.getElementById("ipAddress").value.trim();
    const prefixInput = document.getElementById("subnetMask").value;
    const prefix = Number(prefixInput);
    const results = document.getElementById("subnetResults");

    const parts = ip.split(".");

    if (
        parts.length !== 4 ||
        parts.some(part =>
            !/^\d+$/.test(part) ||
            Number(part) < 0 ||
            Number(part) > 255
        ) ||
        prefixInput === "" ||
        prefix < 0 ||
        prefix > 32
    ) {
        results.textContent =
            "Please enter a valid IPv4 address and prefix (0–32).";
        return;
    }

    const ipNumber = parts.reduce(
        (value, part) => value * 256 + Number(part), 0
    );

    const mask = prefix === 0
        ? 0
        : (0xFFFFFFFF << (32 - prefix)) >>> 0;

    const network = (ipNumber & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;

    function toIP(number) {
        return [
            number >>> 24,
            (number >>> 16) & 255,
            (number >>> 8) & 255,
            number & 255
        ].join(".");
    }

    const totalAddresses = Math.pow(2, 32 - prefix);

    let usableHosts = totalAddresses;

    if (prefix >= 1 && prefix <= 30) {
        usableHosts -= 2;
    } else if (prefix === 31) {
        usableHosts = 2;
    }

    results.innerHTML = `
        <h3>Subnet Results</h3>
        <p><strong>Network:</strong> ${toIP(network)}</p>
        <p><strong>Subnet Mask:</strong> ${toIP(mask)}</p>
        <p><strong>Broadcast:</strong> ${toIP(broadcast)}</p>
        <p><strong>Total Addresses:</strong> ${totalAddresses}</p>
        <p><strong>Usable Hosts:</strong> ${usableHosts}</p>
    `;
}

// =====================================
// 11. CCNA COMMAND LIBRARY
// =====================================

const commands = [
    // BASIC COMMANDS
    {
        command: "enable",
        description: "Enters privileged EXEC mode."
    },
    {
        command: "configure terminal",
        description: "Enters global configuration mode."
    },
    {
        command: "show running-config",
        description: "Displays the active configuration."
    },
    {
        command: "show startup-config",
        description: "Displays the saved configuration."
    },
    {
        command: "show version",
        description: "Displays IOS and hardware information."
    },

    // INTERFACE COMMANDS
    {
        command: "show ip interface brief",
        description: "Displays interface IP addresses and status."
    },
    {
        command: "show interfaces",
        description: "Displays detailed interface information."
    },
    {
        command: "show interfaces status",
        description: "Displays switch port status."
    },

    // VLAN COMMANDS
    {
        command: "show vlan brief",
        description: "Displays configured VLANs."
    },
    {
        command: "show interfaces trunk",
        description: "Displays trunk port information."
    },
    {
        command: "show mac address-table",
        description: "Displays learned MAC addresses."
    },

    // ROUTING COMMANDS
    {
        command: "show ip route",
        description: "Displays the IPv4 routing table."
    },
    {
        command: "show ip protocols",
        description: "Displays routing protocol information."
    },
    {
        command: "show ip ospf neighbor",
        description: "Displays OSPF neighbor relationships."
    },
    {
        command: "show ip eigrp neighbors",
        description: "Displays EIGRP neighbors."
    },
    {
        command: "show ip rip database",
        description: "Displays RIP database information."
    },

    // HSRP COMMANDS
    {
        command: "show standby brief",
        description: "Displays HSRP group and router states."
    },

    // TROUBLESHOOTING
    {
        command: "ping",
        description: "Tests connectivity between network devices."
    },
    {
        command: "traceroute",
        description: "Helps identify the path to a destination."
    },
    {
        command: "show cdp neighbors",
        description: "Displays directly connected Cisco devices."
    },

    // SAVE CONFIGURATION
    {
        command: "copy running-config startup-config",
        description: "Saves the current configuration."
    }
];

function displayCommands(search = "") {
    const list = document.getElementById("commandList");

    if (!list) return;

    const filtered = commands.filter(item =>
        item.command.toLowerCase().includes(search.toLowerCase())
    );

    list.innerHTML = filtered.map(item => `
        <div class="command-item">
            <h4>${item.command}</h4>
            <p>${item.description}</p>
        </div>
    `).join("") || "<p>No commands found.</p>";
}

// =====================================
// 12. COPY SUBNET RESULTS
// =====================================

function copySubnetResults() {
    const results = document.getElementById("subnetResults");

    if (!results || !results.innerText.trim()) {
        alert("Please calculate a subnet first!");
        return;
    }

    if (!navigator.clipboard) {
        alert("Copying is unavailable in this browser context.");
        return;
    }

    navigator.clipboard.writeText(results.innerText)
        .then(() => {
            alert("Subnet results copied successfully!");
        })
        .catch(() => {
            alert("Unable to copy. Please try again.");
        });
}