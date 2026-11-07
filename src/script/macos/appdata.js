// App data structure
const appData = {
    cumulus: {
        name: 'Cumulus',
        icon: 'assets/macos/icons/cumulus.png',
        description: 'A simple, Vision OS inspired weather app available on iOS, iPadOS and macOS. Beautiful design meets functionality.',
        tech: ['Swift', 'SwiftUI', 'WeatherKit'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/us/app/cumulus/id6742735497', label: 'App Store' },
            { type: 'website', url: 'https://getcumulus.app', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/CumulusApp', label: 'GitHub' }
        ]
    },
    pinboard: {
        name: 'PinBoard',
        icon: 'assets/macos/icons/pinboard.png',
        description: 'A notes and reminders app that uses live activities, available on iOS and iPadOS. Stay organized with style.',
        tech: ['Swift', 'Live Activities', 'CoreData'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/us/app/pinboard-better-notes/id6747376814', label: 'App Store' },
            { type: 'website', url: 'https://getpinboard.app', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/PinBoardApp', label: 'GitHub' }
        ]
    },
    tailtag: {
        name: 'TailTag',
        icon: 'assets/macos/icons/tailtag.png',
        description: 'A planespotter app that helps you track aircraft you have seen. Perfect for aviation enthusiasts.',
        tech: ['Swift', 'SwiftUI', 'CoreData'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/us/app/tailtag/id6747738157', label: 'App Store' },
            { type: 'website', url: 'https://gettailtag.app', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/TailTagApp', label: 'GitHub' }
        ]
    },
    flipcards: {
        name: 'FlipCards',
        icon: 'assets/macos/icons/flipcards.png',
        description: 'A flashcard app designed to help you study and memorize information efficiently. Perfect for students and lifelong learners.',
        tech: ['Swift', 'SwiftUI', 'CoreData'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/gb/app/flipcards-revision-made-easy/id6749154468', label: 'App Store' },
            { type: 'website', url: 'https://getflipcards.app', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/FlipCardsApp', label: 'GitHub' }
        ]
    },
    latch: {
        name: 'Latch',
        icon: 'assets/macos/icons/latch.png',
        description: 'Latch is a local password manager designed for secure credential storage, with built-in TOTP support.',
        tech: ['Swift', 'SwiftUI', 'Keychain'],
        links: [
            { type: 'appstore', url: 'https://testflight.apple.com/join/Zz9YuRC2', label: 'TestFlight' },
            { type: 'website', url: 'https://appsbyjosh.com/latch.html', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/LatchApp', label: 'GitHub' }
        ]
    },
    pulse: {
        name: 'Pulse',
        icon: 'assets/macos/icons/pulse.png',
        description: 'Pulse is a diagnostics app designed to help verify the core functionality of your iPhone.',
        tech: ['Swift', 'SwiftUI', 'Diagnostics'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/gb/app/pulse-mobile-diagnostics/id6757356341', label: 'App Store' },
            { type: 'website', url: 'https://appsbyjosh.com/pulse.html', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/PulseApp', label: 'GitHub' }
        ]
    },
    moments: {
        name: 'Moments',
        icon: 'assets/macos/icons/moments.png',
        description: 'Moments is a countdown app designed to help track important dates.',
        tech: ['Swift', 'SwiftUI', 'ActivityKit'],
        links: [
            { type: 'appstore', url: 'https://apps.apple.com/gb/app/moments-countdown/id6759080639', label: 'App Store' },
            { type: 'website', url: 'https://appsbyjosh.com/moments.html', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/MomentsApp', label: 'GitHub' }
        ]
    },
    luma: {
        name: 'Luma',
        icon: 'assets/apps/other/luma.png',
        type: 'macOS App',
        description: 'A macOS menu bar app for turning the illuminated Apple logo on or off on supported MacBook Pro models.',
        tech: ['macOS', 'Menu Bar', 'Hardware Control'],
        links: [
            { type: 'website', url: 'https://joshon360hz.github.io/LumaApp/', label: 'Website' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/LumaApp', label: 'GitHub' }
        ]
    },
    ht: {
        name: 'Horizon Travels',
        icon: 'assets/macos/icons/ht.png',
        description: 'A web-based flight booking system built with Python (Flask), CSS, JavaScript, HTML and SQL.',
        tech: ['Python', 'Flask', 'SQL'],
        links: [
            { type: 'github', url: 'https://github.com/JoshOn360Hz/HorizonTravels-webyear1', label: 'GitHub' }
        ]
    },
    abj: {
        name: 'Apps By Josh',
        icon: 'assets/macos/icons/abj.png',
        description: 'Landing page and promotional website for my App Store portfolio.',
        tech: ['CSS', 'HTML', 'JavaScript'],
        links: [
            { type: 'website', url: 'https://appsbyjosh.com', label: 'Website' }
        ]
    },
    uweai: {
        name: 'UWE AI',
        icon: 'assets/macos/icons/uweai.png',
        description: 'Website for the UWE AI Autonomous Racing Society, showcasing autonomous racing technology and society activities.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        links: [
            { type: 'website', url: 'https://uweai.co.uk/', label: 'Website' },
            { type: 'github', url: 'https://github.com/UWE-FSAI/Web', label: 'GitHub' }
        ]
    },
    tbj: {
        name: 'Tech By Josh',
        icon: 'assets/macos/icons/tbj.png',
        description: 'The website for my tech support business built with JavaScript, CSS and HTML.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        links: [
            { type: 'website', url: 'https://techbyjosh.dev/', label: 'Website' }
        ]
    },
    mirror: {
        name: 'Smart Mirror Web',
        icon: 'assets/macos/icons/mirror.png',
        description: 'Web-based mirror OS displaying date, time, weather and calendar for smart mirror integration.',
        tech: ['Flask', 'API', 'IOT'],
        links: [
            { type: 'github', url: 'https://github.com/JoshOn360Hz/smartmirrorweb', label: 'GitHub' }
        ]
    },
    cts: {
        name: 'Keypad Project',
        icon: 'assets/macos/icons/CTS.png',
        description: 'Escape room puzzle project featuring Arduino-based keycard and wiring system.',
        tech: ['Arduino', 'C++', 'Wiring'],
        links: [
            { type: 'website', url: 'https://app.arduino.cc/sketches/13683222-1e2f-4236-b747-e238dbb75ecc?view-mode=preview', label: 'Arduino Web Editor' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/CTS-Project', label: 'GitHub' }
        ]
    },
    r1: {
        name: 'R1 Modification',
        icon: 'assets/macos/icons/r1.png',
        description: 'Custom modifications to Rabbit R1 Android experience, adding stock features and customizations.',
        tech: ['Android', 'Custom ROM', 'Hardware'],
        links: [
            { type: 'github', url: 'https://github.com/JoshOn360Hz/Making-the-R1-useful', label: 'GitHub' }
        ]
    },
    led: {
        name: 'Comms Loop',
        icon: 'assets/macos/icons/led.png',
        description: 'Using an Arduino, photoresistor and an LED to transmit bytes and decode them into outputs.',
        tech: ['Arduino', 'Electronics', 'Hardware'],
        links: [
            { type: 'website', url: 'https://app.arduino.cc/sketches/1edd2233-3956-43df-a079-eebec21027b4?view-mode=preview', label: 'Arduino Web Editor' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/ComsLoopArduino', label: 'GitHub' }
        ]
    },
    eligibility: {
        name: 'Eligibility Bypass',
        icon: 'assets/macos/icons/eligibility.png',
        description: 'Replace eligibility files to control region restricted features on jailbroken iOS devices.',
        tech: ['Jailbreak', 'iOS', 'System Modification'],
        links: [
            { type: 'github', url: 'https://github.com/JoshOn360Hz/EligibilityBypass', label: 'GitHub' }
        ]
    },
    gungame: {
        name: 'Gun Game',
        icon: 'assets/macos/icons/gungame.png',
        description: 'Verse and UEFN Gun Game map with custom POIs created for a streamer friend.',
        tech: ['UEFN', 'Verse', 'Gaming'],
        links: [
            { type: 'website', url: 'com.epicgames.launcher://apps/fn%3A4fe75bbc5a674f4f9b356b5c90567da5%3AFortnite?action=launch&silent=true&arg=-IslandOverride%3A6788-1220-9273', label: 'Play on Fortnite' }
        ]
    },
    val: {
        name: 'Val Randomiser',
        icon: 'assets/macos/icons/val.png',
        description: 'C application with nice UI to randomly select Valorant agents, also available as web WASM app.',
        tech: ['C', 'Gaming', 'WASM'],
        links: [
            { type: 'website', url: 'https://joshon360hz.github.io/ValRandomiser-web/', label: 'View WASM App' },
            { type: 'github', url: 'https://github.com/JoshOn360Hz/ValRandomiser', label: 'GitHub' }
        ]
    },
    wearoswatchfaces: {
        name: 'WearOS Watchfaces',
        icon: 'assets/macos/icons/wearoswatchfaces.png',
        description: 'A collection of custom watchfaces for WearOS devices.',
        tech: ['Android', 'WearOS', 'Customization'],
        links: [
            { type: 'website', url: 'https://joshon360hz.github.io/WearOSWatchfaces/', label: 'Website' }
        ]
    },
    newspotlight: {
        name: 'New Spotlight Manager',
        icon: 'assets/macos/icons/newspotlight.png',
        description: 'A Python script to enable or disable the redesigned Spotlight and Launchpad UI in the macOS Tahoe beta.',
        tech: ['Python', 'macOS', 'System Modification'],
        links: [
            { type: 'github', url: 'https://github.com/JoshOn360Hz/New-Spotlight-Manager', label: 'GitHub' }
        ]
    }
};

