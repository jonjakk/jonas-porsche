document.addEventListener("DOMContentLoaded", async function() {

    //proxy
    const proxy = 'https://abc-proxy-2552551e6d2c.herokuapp.com/'
    
    //config
    const config = {
        vehicle: "sport",
        engine: "1",
        battery: "1",
        color: "bluesilver",
        interior: "1"
    }

    // PORSCHE COLOR PALETTE MAPPED TO LOGIC KEYS
    const global_color_options = [
        {
            option_name : "Carrara White Metallic",
            option_base_name : "white",
            price: 0
        },
        {
            option_name : "Gentian Blue Metallic",
            option_base_name : "bluesilver",
            price: 2400
        },
        {
            option_name : "Deep Sea Blue",
            option_base_name : "blue",
            price: 0
        },
        {
            option_name : "Lava Orange",
            option_base_name : "orange",
            price: 0
        },
        {
            option_name : "Oak Green Metallic",
            option_base_name : "green",
            price: 0
        },
        {
            option_name : "Jet Black Metallic",
            option_base_name : "black",
            price: 3200
        }
        
    ];

    const config_definition = [
        {   
            // MAPPED TO PORSCHE 911 GT3 RS
            vehicle_title : "hyper", // Keep key for image loading compatibility
            vehicle_ai_title : "sport",
            display_name: "911 GT3 RS",
            tagline : "Motorsport technology meets the road. 4.0-liter high-revving naturally aspirated engine.",
            base_price : 241300,
            stats : [
                { unit: "2.7",
                    uom: "s",
                    description: "0 - 100 km/h"},
                { unit: "296",
                    uom: "km/h",
                    description: "Top speed"},
                { unit: "525",
                    uom: "PS",
                    description: "Power"}
            ],
            engine_options : [{
                option_name : "4.0L NA Flat-Six",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "Weissach Package",
                option_base_name : "2",
                price: 34600
            }],
            battery_options : [{
                option_name : "Standard Lightweight",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "Li-Ion Starter Battery",
                option_base_name : "2",
                price: 1500
            }],
            color_options : global_color_options,
            interior_options : [{
                option_name : "Race-Tex / Black",
                option_base_name : "1",
                price: 0
            },{
                option_name : "Leather / Guards Red Stitching",
                option_base_name : "2",
                price: 5400
            },
            {
                option_name : "Club Leather Truffle Brown",
                option_base_name : "3",
                price: 2800
            }]
        },
        {   
            // MAPPED TO PORSCHE TAYCAN TURBO S
            vehicle_title : "sedan", // Keep key for image loading
            vehicle_ai_title : "luxury",
            display_name: "Taycan Turbo S",
            tagline : "Pure emotion and maximum electric performance.",
            base_price : 209000,
            stats : [
                { unit: "2.4",
                    uom: "s",
                    description: "0 - 100 km/h"},
                { unit: "260",
                    uom: "km/h",
                    description: "Top speed"},
                { unit: "938",
                    uom: "PS",
                    description: "Overboost"}
            ],
            engine_options : [{
                option_name : "Dual Motor AWD",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "Performance Plus",
                option_base_name : "2",
                price: 12000
            }],
            battery_options : [{
                option_name : "Performance Battery Plus",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "Intelligent Range Manager",
                option_base_name : "2",
                price: 800
            }],
            color_options : global_color_options,
            interior_options : [{
                option_name : "Leather Free Black",
                option_base_name : "1",
                price: 0
            },{
                option_name : "Olea Club Leather",
                option_base_name : "2",
                price: 5400
            }]
        },
        {   
            // MAPPED TO PORSCHE CAYENNE / VISION RENNDIENST CONCEPT
            vehicle_title : "van", // Keep key for image loading
            vehicle_ai_title : "van",
            display_name: "Cayenne (Adventure Spec)",
            tagline : "The quintessential sports car for five. Off-road ready.",
            base_price : 82300,
            stats : [
                { unit: "4.7",
                    uom: "s",
                    description: "0 - 100 km/h"},
                { unit: "248",
                    uom: "km/h",
                    description: "Top speed"},
                { unit: "463",
                    uom: "km",
                    description: "Range"}
            ],
            engine_options : [{
                option_name : "3.0L V6 Turbo",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "4.0L V8 Twin-Turbo",
                option_base_name : "2",
                price: 12700
            }],
            battery_options : [{
                option_name : "Standard",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "E-Hybrid System",
                option_base_name : "2",
                price: 5000
            }],
            color_options : global_color_options,
            interior_options : [{
                option_name : "Standard Interior Black",
                option_base_name : "1",
                price: 0
            },{
                option_name : "Leather Interior Beige",
                option_base_name : "2",
                price: 5400
            },
            {
                option_name : "Club Leather w/ Cross Stitching",
                option_base_name : "3",
                price: 6100
            }]
        },
        {   
            // MAPPED TO PORSCHE MACAN ELECTRIC
            vehicle_title : "suv", // Keep key for image loading
            vehicle_ai_title : "suv",
            display_name: "Macan Electric",
            tagline : "Keep your essence. The first all-electric SUV from Porsche.",
            base_price : 78800,
            stats : [
                { unit: "5.2",
                    uom: "s",
                    description: "0 - 100 km/h"},
                { unit: "220",
                    uom: "km/h",
                    description: "Top speed"},
                { unit: "613",
                    uom: "km",
                    description: "WLTP Range"}
            ],
            engine_options : [{
                option_name : "Macan 4 Powertrain",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "Macan Turbo Powertrain",
                option_base_name : "2",
                price: 34600
            }],
            battery_options : [{
                option_name : "100 kWh Performance Battery",
                option_base_name : "1",
                price: 0
            },
            {
                option_name : "High Voltage Booster",
                option_base_name : "2",
                price: 7800
            }],
            color_options : global_color_options,
            interior_options : [{
                option_name : "Leather Package Black",
                option_base_name : "1",
                price: 0
            },{
                option_name : "Extended Leather Chalk",
                option_base_name : "2",
                price: 5400
            }]
        }
        
    ];
    
    // State map
    STATE_PAUSE = 99;
    STATE_START_SCREEN = 0;
    STATE_END = 1;
    STATE_SURVEY_1 = 2;
    STATE_SURVEY_2 = 3;
    STATE_SURVEY_3 = 4;
    STATE_SURVEY_4 = 5;
    STATE_SURVEY_5 = 6;
    STATE_ROUND_1_FINISHED = 7;
    STATE_START_ROUND_2 = 8;
    STATE_LOADING = 9;
    STATE_ERROR = 10;
    STATE_LOADING_DARK = 11;
    STATE_CREATE_PROFILE = 12;
    STATE_REVIEW_PROFILE = 13;
    STATE_CONFIGURE_VEHICLE_MAIN = 14;
    STATE_CHANGE_VEHICLE = 15;
    STATE_CONFIG_CATEGORY = 16;
    STATE_STAGE_3 = 17;
    //where do we want to start?
    let STARTING_STATE = STATE_PAUSE;
    //STARTING_STATE = STATE_CHAT;
    let cookieId = "";
    let iot_interval_id;
    let state = 11;
    
    //CONSTANTS
    COOKIE_NAME_STATE = "state";
    logging = true;
////////////////////////////////////////
    DEV_MODE = false;                /// TOGGLE DEVELOPMENT MODE ON/OFF
//////////////////////////////////////
    DEV_STARTING_STATE = STATE_CREATE_PROFILE;
    DEMO_STATE_OFF = "off";
    DEMO_STATE_STAGE1 = "stage1";
    DEMO_STATE_STAGE2 = "stage2";
    DEMO_STATE_STAGE3 = "stage3";
    const currentUrl = window.location.protocol + '//' + window.location.host + window.location.pathname;
    const global_state_history = [];
    let configuser;
    
    const mileageThreshold = 12000;
    let eventCounter = 50;
    let imageFileName = "";
    let imageToAttach;
    let imageUrl = '';
    let option_buttons = [];
    let city = "";
    let country = "";
    let lat;
    let lon;
    let geosource = "unknown";
    const surveyPath = ["0","0","0","0"];
    let userColor = '#999999';
    
    window.addEventListener('popstate', function (event) {
        if(global_state_history[global_state_history.length - 2]){
            if(event.state === global_state_history[global_state_history.length - 2]){
                slideState(event.state, true, true);
            } else {
                slideStateLeft(event.state, false, true);
            }
        }
    });

    getIpGeoLocation();
    if(DEV_MODE){
        SalesforceInteractions = null;
    } else {
        (function() {
            'use strict';       
            const dc_domain = "https://cdn.c360a.salesforce.com/beacon/c360a/e54c0bd0-134d-4d7d-ba66-64555b16dacd/scripts/c360a.min.js";
            const sc = document.createElement("script");
            sc.setAttribute("src", dc_domain);
            sc.setAttribute("type", "text/javascript");
            document.head.appendChild(sc);
            console.log("webSdk script attached");
        })();
    }
    

    document.getElementById("state-99-tryagain").addEventListener("click", event => {
        location.reload();
    }, false);

    /* check global demostate */
    let demostate;
    let democohort;
    if(DEV_MODE){ 
        demostate = DEMO_STATE_STAGE3
        document.getElementById("devmodeindicator").classList.remove("hidden");
    } else {
        const demosettings = await getDemoStateNew();
        log("demosettings = " + JSON.stringify(demosettings),"main","#ff00ff");
        demostate = demosettings.state__c;
        democohort = demosettings.demo_cohort__c;
    }
    log("demostate response " + demostate,"main","#f2018f");
    switch (demostate) {
        case DEMO_STATE_OFF:
            log("demostate is " + demostate, "main", "#f2018f");
            setState(STATE_PAUSE);
            break;
    
        case DEMO_STATE_STAGE1:
            log("demostate is " + demostate, "main", "#f2018f");
            STARTING_STATE = STATE_START_SCREEN;
            setState(STARTING_STATE);
    
            document.getElementById("state-0-consent").addEventListener("click", event => {
                if(consent())setState(STATE_SURVEY_1);
            }, false);
            
            document.getElementById("state-0-noconsent").addEventListener("click", event => {
                noconsent();
            }, false);
            
            document.getElementById("state-1-return").addEventListener("click", event => {
                setState(STATE_START_SCREEN);
            }, false);
            
            Array.from(document.querySelectorAll(".question-container")).forEach(element => {
                element.addEventListener("click", event => {
                    sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                    sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, event.currentTarget.dataset.an);
                    setState(parseInt(event.currentTarget.dataset.state) + 1);
                });
            });
            
            document.getElementById("color-code").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, "0");
                saveCookieCore();
                setState(STATE_ROUND_1_FINISHED);
            }, false);
            
            document.getElementById("state-2-neither").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, event.currentTarget.dataset.an);
                setState(STATE_SURVEY_2);
            }, false);
            
            document.getElementById("state-3-neither").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, event.currentTarget.dataset.an);
                setState(STATE_SURVEY_3);
            }, false);
            
            document.getElementById("state-4-neither").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, event.currentTarget.dataset.an);
                setState(STATE_SURVEY_4);
            }, false);
            
            document.getElementById("state-5-neither").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, event.currentTarget.dataset.an);
                setState(STATE_SURVEY_5);
            }, false);
            
            document.getElementById("state-6-neither").addEventListener("click", event => {
                sendBehaviouralEvent(event.currentTarget.dataset.question, event.currentTarget.dataset.answer);
                sendSurveyResult(SalesforceInteractions.getAnonymousId(), event.currentTarget.dataset.question, event.currentTarget.dataset.answer, event.currentTarget.dataset.state, "0");
                saveCookieCore();
                setState(STATE_ROUND_1_FINISHED);
            }, false);
            
            document.getElementById("state-7-startAgain").addEventListener("click", event => {
                setState(STATE_START_SCREEN);
            }, false);
            
            document.getElementById("state-7-reload").addEventListener("click", event => {
                checkDemoState(2);
            }, false);
            break;

        case DEMO_STATE_STAGE2:
            stage2actions();
            break;

        case DEMO_STATE_STAGE3:
            stage3actions();
            break;
        default:
            log("Unknown demostate: " + demostate, "main", "#ff0000");
            break;
    }

    async function waitForSalesforceInteractions(timeout = 5000, interval = 200) {
        const maxTries = Math.ceil(timeout / interval);
        let tries = 0;
    
        while (typeof SalesforceInteractions === 'undefined') {
            if (tries >= maxTries) {
                console.warn("SalesforceInteractions did not load in time.");
                return undefined;
            }
            await new Promise(resolve => setTimeout(resolve, interval));
            tries++;
        }
    
        return SalesforceInteractions;
    }
    
    async function stage2actions(){
        let affinity;
        if(typeof SalesforceInteractions === 'undefined'){
            initEmbeddedMessaging();
        }
        document.getElementById("file-input").addEventListener("change", event => {loadUserImage()}, false);
        document.getElementById("state-12-submit").addEventListener("click", async event => {
            setState(STATE_LOADING,false,false);
            setProfileView();
            const status = await createProfile();
            if(status){
                setState(STATE_REVIEW_PROFILE);
            } else {
                log("error creating profile", "main", "#ff0000",true);
                document.getElementById("error").innerHTML = "error creating profile";
                setState(STATE_ERROR);
            }
            
        }, false);
        document.getElementById("state-12-geo").addEventListener("click", event => {
            getGeoLocation();
            
        });
        document.getElementById("state-14-return").addEventListener("click",event => {
            slideState(global_state_history[global_state_history.length - 2],true);
        });
        document.getElementById("state-8-next").addEventListener("click",event => {
            initConfig(affinity.vehicle, affinity.color);
            setState(STATE_CONFIGURE_VEHICLE_MAIN);
        });
        document.getElementById("state-8-change").addEventListener("click",event => {
            initVehicleChoice(affinity.vehicle, affinity.color);
            slideStateLeft(STATE_CHANGE_VEHICLE);
        });
        document.getElementById("state-13-check").addEventListener("click",event => {
            checkDemoState(3);
        });
        document.getElementById("state-14-slider-left").addEventListener("click", event => {
            plusSlides(-1);
        });
        document.getElementById("state-14-slider-right").addEventListener("click", event => {
            plusSlides(1);
        });
        document.getElementById("config-button-engine").addEventListener("click", event => {
            prepConfig("engine");
            setState(STATE_CONFIG_CATEGORY);
        });
        document.getElementById("config-button-battery").addEventListener("click", event => {
            prepConfig("battery");
            setState(STATE_CONFIG_CATEGORY);
        });
        document.getElementById("config-button-color").addEventListener("click", event => {
            prepConfig("color");
            setState(STATE_CONFIG_CATEGORY);
        });
        document.getElementById("config-button-interior").addEventListener("click", event => {
            prepConfig("interior");
            setState(STATE_CONFIG_CATEGORY);
        });
        document.getElementById("state-16-return").addEventListener("click",event => {
            slideState(global_state_history[global_state_history.length - 2],true);
        });
        document.getElementById("state-16-confirm").addEventListener("click",event => {
            slideState(global_state_history[global_state_history.length - 2],true);
        });
        
        document.getElementById("state-15-return").addEventListener("click",event => {
            slideState(global_state_history[global_state_history.length - 2],true);
        });
        document.getElementById("state-14-submit").addEventListener("click",event => {
            embeddedservice_bootstrap?.utilAPI?.hideChatButton();
            slideStateLeft(STATE_CREATE_PROFILE);
        });
        
        setState(STATE_LOADING,false,false);

        const SI = await waitForSalesforceInteractions();

        if (SI) {
            affinity = await getCustomerAffinity(SalesforceInteractions.getAnonymousId());
            if (affinity) {
                cookieId = SalesforceInteractions.getAnonymousId();
                affinity = JSON.parse(removeJsonFormatting(affinity));
                initStage2StartScreen(affinity);
                if(embeddedservice_bootstrap.utilAPI){
                    embeddedservice_bootstrap.utilAPI.showChatButton();
                } else {
                    window.addEventListener("onEmbeddedMessagingReady", () => {
                        console.log("Received the onEmbeddedMessagingReady event…");
                        embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({"cookieId" : SalesforceInteractions.getAnonymousId()});
                    
                    });
                    
                    initEmbeddedMessaging();
                }
                
                setState(STATE_START_ROUND_2);
            } else {
                log("no affinities loaded", "main", "#ff0000",true);
                affinity = { "customerId": "47eef61e01915a03", 
                "vehicle": "van", 
                "color": "white", 
                "cta": "Embrace adventure and luxury with our electric camper van.", 
                "reason": "Default proposal." }
                initStage2StartScreen(affinity);
                setState(STATE_START_ROUND_2);
            }
        } else {
            log("SalesforceInteractions not set", "main", "#ff0000",true);
            document.getElementById("error").innerHTML = "Error retrieving affinities, SalesforceInteractions script not loaded";
            if(DEV_MODE){
                affinity = {
                    customerId: "461fd642654a0821",
                    vehicle: "luxury",
                    color: "green",
                    cta: "Experience unparalleled comfort and elegance.",
                    reason: "Based on your preference for a lavish garden."
                    }
                initStage2StartScreen(affinity);
                initConfig(affinity.vehicle, affinity.color);
                initVehicleChoice(config.vehicle, config.color);
                setState(DEV_STARTING_STATE);
            } else {
                setState(STATE_ERROR);
            }
            
        }
    }

    async function stage3actions() {
        let latest_config;
        log("demostate is " + demostate, "main", "#f2018f");
    
        document.getElementById("state-17-start").addEventListener("click", event => {
            startTracking();
        }, false);
        document.getElementById("state-17-stop").addEventListener("click", event => {
            stopTracking();
        }, false);
    
        setState(STATE_LOADING, false, false);
    
        await new Promise(resolve => setTimeout(resolve, 500));
    
        if (SalesforceInteractions !== undefined) {
            try {
                latest_config = await getConfig(SalesforceInteractions.getAnonymousId());
                if (latest_config) {
                    cookieId = SalesforceInteractions.getAnonymousId();
                    log("latest config = " + JSON.stringify(latest_config), "stage3actions", "#00ffdd");
                    initStage3StartScreen(latest_config);
    
                    if (embeddedservice_bootstrap.utilAPI) {
                        embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({ "cookieId": cookieId });
                        embeddedservice_bootstrap.utilAPI.showChatButton();
                    } else {
                        window.addEventListener("onEmbeddedMessagingReady", () => {
                            console.log("Received the onEmbeddedMessagingReady event…");
                            embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({ "cookieId": cookieId });
                        });
                        initEmbeddedMessaging();
                    }
    
                    setState(STATE_STAGE_3);
                } else {
                    handleError("no config could be obtained");
                }
            } catch (error) {
                handleError("Error retrieving config: " + error.message);
            }
        } else {
            handleError("SalesforceInteractions not set. Script not loaded.");
        }
    }
    
    function handleError(message) {
        log(message, "main", "#ff0000", true);
        document.getElementById("error").innerHTML = message;
        setState(STATE_ERROR);
    }
    
    async function checkDemoState(stageLock){
        const demosettings = await getDemoStateNew();
        log("demosettings = " + JSON.stringify(demosettings),"main","#ff00ff");
        demostate = demosettings.state__c;
        democohort = demosettings.demo_cohort__c;
         if(stageLock === 2){
            if(demostate === DEMO_STATE_STAGE2){
            stage2actions();
            document.getElementById("globalerror").innerHTML = "";
            } else {
            document.getElementById("globalerror").innerHTML = "Stage 2 has not been activated yet";
            }
        }
        if(stageLock === 3){
            if(demostate === DEMO_STATE_STAGE3){
                stage3actions();
               document.getElementById("globalerror").innerHTML = "";
            } else {
               document.getElementById("globalerror").innerHTML = "Stage 3 has not been activated yet";
            }
               
           }
    }
    
    // slider stuff
    let slideIndex = 0;
    const slides = document.querySelectorAll(".config-slider-image img");
    const dots = document.querySelectorAll(".config-slider-bottom div");
    const totalSlides = slides.length;

    function initSlider() {
        const firstSlide = slides[0].cloneNode(true);
        const lastSlide = slides[totalSlides - 1].cloneNode(true);
        
        document.querySelector(".config-slider-image").appendChild(firstSlide);
        document.querySelector(".config-slider-image").insertBefore(lastSlide, slides[0]);
        
        document.querySelector(".config-slider-image").style.transform = `translateX(-100%)`;
    }

    function showSlide(index) {
        const slidesContainer = document.querySelector(".config-slider-image");
        slidesContainer.style.transition = 'transform 0.5s ease-in-out';
        slidesContainer.style.transform = `translateX(${-index * 100}%)`;
        slideIndex = index;
    
        slidesContainer.addEventListener('transitionend', () => {
            if (slideIndex === 0) {
                slidesContainer.style.transition = 'none';
                slideIndex = totalSlides;
                slidesContainer.style.transform = `translateX(${-slideIndex * 100}%)`;
            } else if (slideIndex === totalSlides + 1) {
                slidesContainer.style.transition = 'none';
                slideIndex = 1;
                slidesContainer.style.transform = `translateX(-100%)`;
            }
        });
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.remove("config-slider-indicator-active");
            dot.classList.add("config-slider-indicator-inactive");
            if (i === slideIndex - 1 || 
                slideIndex > totalSlides && i === 0 ||
                slideIndex === 0 && i === totalSlides-1) {
                dot.classList.remove("config-slider-indicator-inactive");
                dot.classList.add("config-slider-indicator-active");
            }
        });
    }

    function plusSlides(n) {
        showSlide(slideIndex + n);
    }

    initSlider();
    showSlide(slideIndex + 1);

    function setState(newState, backward = false, logInHistory = true) {
        if(state===newState)return;
        console.log("setState(" + newState + ")");
        if(logInHistory){
            updateURL(newState, backward);
            if(backward){
                global_state_history.pop();  
              } else {
                global_state_history.push(newState);
              } 
        }
        document.getElementById("state-"+state).classList.add("hidden");
        document.getElementById("state-"+newState).classList.remove("hidden");
        state = newState;
        setTimeout(() => {
            setBodyDimensions();
        }, 200);
    }

    function slideState(newState, backward = false, browserButton = false) {
        if(state===newState)return;
        console.log("setState(" + newState + ")");
        if(!browserButton)updateURL(newState, backward);
        if(backward){
            global_state_history.pop();  
          } else {
            global_state_history.push(newState);
          } 
        const oldstate = state;
        document.getElementById("state-"+state).classList.add("slideright");
        document.getElementById("state-"+newState).classList.remove("hidden");
        
        setTimeout(() => {
            setBodyDimensions();
        }, 200);
        setTimeout(() => {
            document.getElementById("state-"+oldstate).classList.add("hidden");
            document.getElementById("state-"+oldstate).classList.remove("slideright");
        }, 300);
        state = newState;
    }

    function slideStateLeft(newState, backward = false, browserButton = false) {
        if(state===newState)return;
        if(!browserButton)updateURL(newState, backward);
        if(backward){
          global_state_history.pop();  
        } else {
          global_state_history.push(newState);
        } 
        console.log("setState(" + newState + ")");
        const oldstate = state;
        document.getElementById("state-"+state).classList.add("slideleft");
        document.getElementById("state-"+newState).classList.remove("hidden");
        
        setTimeout(() => {
            setBodyDimensions();
        }, 200);
        setTimeout(() => {
            document.getElementById("state-"+oldstate).classList.add("hidden");
            document.getElementById("state-"+oldstate).classList.remove("slideleft");
        }, 300);
        state = newState;
    }

    function updateURL(state, replace = false){
        replace
        ? window.history.replaceState(state, '', currentUrl+"?state="+state+"&u="+configuser)
        : window.history.pushState(state, '', currentUrl+"?state="+state+"&u="+configuser);
    }
  
    function consent(){
        response = true;
        console.log("consent clicked");
        cookieId = SalesforceInteractions?.getAnonymousId();
        
            if(cookieId === ""){
                document.getElementById("error").innerHTML = "tracking cookie could not be set. Enable cookies to participate.";
                log("tracking cookie could not be set.","consent","#ff0000",true);
                setState(STATE_ERROR);
                response = false;
            } else {
                window.addEventListener("onEmbeddedMessagingReady", () => {
                    console.log("Received the onEmbeddedMessagingReady event…");
                    embeddedservice_bootstrap.settings.hideChatButtonOnLoad = true;
                    embeddedservice_bootstrap.prechatAPI.setHiddenPrechatFields({"cookieId" : cookieId});
                });
                initEmbeddedMessaging();
            }
            
        if(SalesforceInteractions){
            SalesforceInteractions.updateConsents({ 
                purpose: SalesforceInteractions.ConsentPurpose.Tracking, 
                provider: "PORSCHE", 
                status: SalesforceInteractions.ConsentStatus.OptIn 
              })
        } else {
            log("SalesforceInteractions Script could not be loaded","consent","#ff0000",true);
            document.getElementById("error").innerHTML = "SalesforceInteractions Script could not be loaded";
                setState(STATE_ERROR);
            response = false;
        }
        sendMessage("consent-event", JSON.stringify({
            cid: cookieId,
            step: '1.1',
            dc: democohort
        }));
        return response;
    }
    
    function noconsent(){
        console.log("no consent clicked");
        setState(STATE_END);
    }
    
    async function sendMessage(mid, payload){
        if(mid === "")return;
        const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/demoping/';
        const data = {
            "mid": mid,
              "payload": payload
        };
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => log(data,"sendMessage"))
        .catch(error => {
            console.error('Error:', error);
            log(error.message,"sendMessage","#ff0000",true);});
    }

    async function sendKinesisMessage(payload){
        const url = 'https://rg84uqexeg.execute-api.eu-central-1.amazonaws.com/v1/electra_iot_data/record';
        const data = payload;
        fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => log(data,"sendMessage"))
        .catch(error => {
            console.error('Error:', error);
            log(error.message,"sendMessage","#ff0000",true);});
    }

    async function getDemoStateNew(){
        try {
            const thisURL = new URL(window.location.href);
            configuser = thisURL.searchParams.get('u')
            const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/demostatecohort/' + configuser;
            const response = await fetch(url, { method: 'GET' });
            const data = await response.json();
            log(data, "getDemoStateNew");
            return data;
        } catch (error) {
            console.error('Error:', error);
            log(error.message,"getDemoStateNew","#ff0000",true);
            return "off";
        }
    }

    async function sendSurveyResult(c,q,a,qn,qa){
        const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/surveystatic/';
        const data = {
            "cid": c,
              "q": q,
              "a": a,
              "qn": qn,
              "an": qa,
              "dc": democohort
        };
        switch (qn) {
            case "2":
                surveyPath[0] = qa;
                break;
            case "3":
                surveyPath[1] = qa;
                break;
            case "4":
                surveyPath[2] = qa;
                break;
            case "5":
                surveyPath[3] = qa;
                break;
            case "6":
                userColor = a;
                break;
            default:
                break;
        }
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => log("response received" + data,"sendSurveyResult","#dd9923"))
        .catch(error => {console.error('Error:', error);
        log(error.message,"sendSurveyResult","#ff0000",true);
    });
    }

    async function getCustomerAffinity(cid){
        try {
            const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/affinitystatic/';
            const data = {
                "cid": cid
            };
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const responseData = await response.json();
            if(!response.ok) return null;
            return responseData;
        } catch (error) {
            console.error('Error:', error);
            log(error.message,"getCustomerAffinity","#ff0000",true);
            return null;
        }
    }
    
    async function getConfig(cid){
        try {
            const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/config/';
            const data = {
                "cid": cid
            };
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            const responseData = await response.json();
            if(!response.ok) return null;
            return responseData;
        } catch (error) {
            console.error('Error:', error);
            log(error.message,"getCustomerConfig","#ff0000",true);
            return null;
        }
    }    

    function setBodyDimensions() {
        window.scrollTo(0,0);
    }
    
    function sendBehaviouralEvent(q,a){
        SalesforceInteractions.sendEvent({
            interaction: {
              name: 'userProfiling',
              eventType: 'userProfiling',
              attributes: {
                  question: q,
                  answer: a
                }
          }})
    }

    function updateProfile(mail,first_name,last_name,config_image,config_name,optIn){
        SalesforceInteractions.sendEvent({
            user: {
            attributes: {
                email: mail,
                firstName: first_name,
                lastName: last_name,
                addressLine1: config_image,
                addressLine2: config_name,
                addressLine3: democohort,
                addressLine4: optIn,
                eventType: 'identity',
                isAnonymous: 0
            }
            }
        })
    }

    /* COLOR PICKER CODE */
    const colorWheel = document.getElementById('color-wheel');
    const shadeSelection = document.getElementById('shade-selection');
    const colorCode = document.getElementById('color-code');
    const touchIndicatorWheel = document.getElementById('touch-indicator-wheel');
    const touchIndicatorShade = document.getElementById('touch-indicator-shade');
    let rectShade = shadeSelection.getBoundingClientRect();
    let rect = colorWheel.getBoundingClientRect();
    
    const tisOffsetX = 30;
    const tisOffsetY = 35;
    let lastTouchIndicatorShadeX = shadeSelection.width - 1;
    let lastTouchIndicatorShadeY = 1;

    let ctxWheel = colorWheel.getContext('2d', { willReadFrequently: true });
    let ctxShade = shadeSelection.getContext('2d', { willReadFrequently: true });
    
    let selectedColor = '#d5001c'; // Default to Porsche Red
    
    function drawColorWheel() {
        const radius = colorWheel.width / 2;
        const toRad = Math.PI / 180;
        const step = 1;
        for (let i = 0; i < 360; i += step) {
            const startAngle = (i - 2) * toRad;
            const endAngle = i * toRad;
            ctxWheel.beginPath();
            ctxWheel.moveTo(radius, radius);
            ctxWheel.arc(radius, radius, radius, startAngle, endAngle);
            ctxWheel.closePath();
            ctxWheel.fillStyle = `hsl(${i}, 100%, 50%)`;
            ctxWheel.fill();
        }
    }
    
    function drawShadeSelection() {
        const radius = shadeSelection.width / 2;
        ctxShade.clearRect(0, 0, shadeSelection.width, shadeSelection.height);
        ctxShade.beginPath();
        ctxShade.arc(radius, radius, radius, 0, 2 * Math.PI);
        ctxShade.fillStyle = 'white';
        ctxShade.fill();
        const gradientColor = ctxShade.createLinearGradient(0, 0, shadeSelection.width, 0);
        gradientColor.addColorStop(0, 'rgba(255,255,255,1)');
        gradientColor.addColorStop(1, selectedColor);
        ctxShade.fillStyle = gradientColor;
        ctxShade.fillRect(0, 0, shadeSelection.width, shadeSelection.height);
        const gradientBlack = ctxShade.createLinearGradient(0, 0, 0, shadeSelection.height);
        gradientBlack.addColorStop(0, 'rgba(0,0,0,0)');
        gradientBlack.addColorStop(1, 'rgba(0,0,0,1)');
        ctxShade.fillStyle = gradientBlack;
        ctxShade.fillRect(0, 0, shadeSelection.width, shadeSelection.height);
    }
    
    function getColorAtPosition(canvas, x, y) {
        const imageData = canvas.getContext('2d').getImageData(x, y, 1, 1).data;
        const [r, g, b] = imageData;
        updateTextColor(r, g, b);
        return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }
    
    function updateTouchIndicatorWheel(x, y) {
        rect = colorWheel.getBoundingClientRect();
        const radius = colorWheel.width / 2;
        const centerX = rect.left + radius;
        const centerY = rect.top + radius;
        const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
        if (distance <= radius) {
            touchIndicatorWheel.style.left = `${x - 20 - rect.x}px`;
            touchIndicatorWheel.style.top = `${y - 20 - rect.y}px`;
            touchIndicatorWheel.style.display = 'block';
        }
    }
    
    function updateTouchIndicatorShade(x, y) {
        touchIndicatorShade.style.left = `${x - 10 + tisOffsetX}px`;
        touchIndicatorShade.style.top = `${y - 10 + tisOffsetY}px`;
        touchIndicatorShade.style.display = 'block';
    }
    
    function handleTouchEvent(event) {
        rectShade = shadeSelection.getBoundingClientRect();
        rect = colorWheel.getBoundingClientRect();
        event.preventDefault();
        const { touches } = event;
        const { clientX, clientY } = touches[0];
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (x >= 0 && x <= colorWheel.width && y >= 0 && y <= colorWheel.height) {
            selectedColor = getColorAtPosition(colorWheel, x, y);
            drawShadeSelection(selectedColor);
            const shadeColor = getColorAtPosition(shadeSelection, lastTouchIndicatorShadeX, lastTouchIndicatorShadeY);
            colorCode.dataset.answer = shadeColor;
            colorCode.style.backgroundColor = shadeColor;
            updateTouchIndicatorWheel(clientX, clientY);
            updateTouchIndicatorShade(lastTouchIndicatorShadeX, lastTouchIndicatorShadeY);
        }
    }
    
    function handleShadeTouchEvent(event) {
        event.preventDefault();
        const { touches } = event;
        const { clientX, clientY } = touches[0];
        const xShade = clientX - rectShade.left;
        const yShade = clientY - rectShade.top;
        if (xShade >= 0 && xShade <= shadeSelection.width && yShade >= 0 && yShade <= shadeSelection.height) {
            const shadeColor = getColorAtPosition(shadeSelection, xShade, yShade);
            colorCode.dataset.answer = shadeColor;
            colorCode.style.backgroundColor = shadeColor;
            updateTouchIndicatorShade(xShade, yShade);
            lastTouchIndicatorShadeX = xShade;
            lastTouchIndicatorShadeY = yShade;
        }
    }
    
    function handleTouchEnd() {}
    
    function isColorLight(r, g, b) {
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return luminance > 0.5;
    }
    
    function updateTextColor(r, g, b) {
        if (isColorLight(r, g, b)) {
            colorCode.style.color = 'black';
        } else {
            colorCode.style.color = 'white';
        }
    }

    colorWheel.addEventListener('touchmove', handleTouchEvent);
    shadeSelection.addEventListener('touchmove', handleShadeTouchEvent);
    colorWheel.addEventListener('touchstart', handleTouchEvent);
    shadeSelection.addEventListener('touchstart', handleShadeTouchEvent);
    colorWheel.addEventListener('touchend', handleTouchEnd);
    shadeSelection.addEventListener('touchend', handleTouchEnd);
    
    drawColorWheel();
    drawShadeSelection();
    
    function log(message, source = "unknown", color="#aaaaaa",error = false){
        if(logging){
          console.log(`%c[${timestamp()}]-%c[${source}] - ${message}`,"color:#999999;font-size:8px",`color: ${color}`);
        }
        if(error){
            sendMessage(source, message);
        }
      }

    function timestamp(){
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const milliseconds = String(now.getMilliseconds()).padStart(3, '0');
        return `${hours}:${minutes}:${seconds}.${milliseconds}`;
    }
    
    function kinesisTimestamp() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const offset = date.getTimezoneOffset();
        const absOffset = Math.abs(offset);
        const sign = offset <= 0 ? "+" : "-";
        const offsetHours = String(Math.floor(absOffset / 60)).padStart(2, '0');
        const offsetMinutes = String(absOffset % 60).padStart(2, '0');
        const formattedTimestamp = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}${sign}${offsetHours}:${offsetMinutes}`;
        return formattedTimestamp;
      }

    function removeJsonFormatting(inputString) {
        let cleanedString = inputString.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        return cleanedString;
    }

    async function createProfile(){
        if(DEV_MODE){
            log("skipped profile creation because DEV MODE", "createProfile()", "#fd93c4");
            return true;
        } else {
            // Updated to use the Display Name for Porsche
            const vehicleDef = config_definition.find(item => item.vehicle_ai_title === config.vehicle);
            updateProfile(document.getElementById("email").value,
            document.getElementById("firstname").value,
            document.getElementById("lastname").value,
            vehicleDef.vehicle_title + '-color-' + config.color + '-main.jpg',
            vehicleDef.display_name, // Send "Porsche 911" etc. instead of internal logic key
            document.getElementById("consent").checked ? "true" : "false"
            );

            const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/create-profile/';
            const data = {
                  "firstname": document.getElementById("firstname").value,
                  "lastname": document.getElementById("lastname").value,
                  "email": document.getElementById("email").value,
                  "consent": document.getElementById("consent").checked,
                  "attachImage": imageToAttach,
                  "attachImageName": imageFileName,
                  "anonymousId": SalesforceInteractions?.getAnonymousId(),
                  "model": vehicleDef.vehicle_title, // Keep API model requirement if strict
                  "engine":config.engine,
                  "battery":config.battery,
                  "color":config.color,
                  "interior":config.interior,
                  "city":city,
                  "country":country,
                  "lat":lat,
                  "lon":lon,
                  "geosource":geosource,
                  "price":calculateTotal(),
                  "dc":democohort
            };
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            try {
                const responseData = await response.json();
                if(!response.ok) return null;
                return responseData;
            } catch (error) {
            log('Error: ' + error,"createProfile","#ff0000",true);
            return null;
            }
        }
    }

    function setProfileView(){
        document.getElementById("state-13-avatar").style.backgroundImage = "url('" + imageUrl + "')";
        document.getElementById("state-13-avatar").style.backgroundSize = "cover";
        document.getElementById("state-13-avatar").style.backgroundPosition = "50% 50%";
        document.getElementById("state-13-title").innerHTML = document.getElementById("firstname").value + " " + document.getElementById("lastname").value;
        document.getElementById("state-13-text").innerHTML = document.getElementById("email").value;
        document.getElementById("state-13-img").setAttribute("src", `img/${config_definition.find(item => item.vehicle_ai_title === config.vehicle).vehicle_title}-color-${config.color}-main.jpg`);
        document.getElementById("state-17-img").setAttribute("src", `img/${config_definition.find(item => item.vehicle_ai_title === config.vehicle).vehicle_title}-color-${config.color}-main.jpg`);
    }

    function loadUserImage(){
        var file = document.getElementById('file-input').files[0];
        let reader = new FileReader();
        if (file) {
            reader.readAsDataURL(file);
            imageFileName = file.name;
        }
        reader.onload =  function(e){
            var image = new Image();
            image.src = e.target.result;
            image.onload = function() {
                var resized = resizeImage(image);
                imageToAttach = resized;
                var newinput = document.createElement("input");
                newinput.type = 'hidden';
                newinput.name = 'images[]';
                newinput.value = resized;
            }
    	};
        reader.onloadend = function () {
            imageUrl = reader.result;
            document.getElementById("avatar").style.backgroundImage = "url('" + imageUrl + "')";
            document.getElementById("avatar").style.backgroundSize = "cover";
            document.getElementById("avatar").style.backgroundPosition = "50% 50%";
        }
    }

    function resizeImage(img) {
        var max_size = 512;
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext("2d");
        var width = img.width;
        var height = img.height;
        var shortSide = Math.min(width, height);
        var startX = (width > height) ? (width - shortSide) / 2 : 0;
        var startY = (height > width) ? (height - shortSide) / 2 : 0;
        canvas.width = max_size;
        canvas.height = max_size;
        ctx.drawImage(img, startX, startY, shortSide, shortSide, 0, 0, max_size, max_size);
        return canvas.toDataURL("image/jpeg",0.5);
    }
    
    function initStage2StartScreen(affinity){
        const vehicle_definition = config_definition.find(item => item.vehicle_ai_title === affinity.vehicle);
        document.getElementById("state-8-cta").innerHTML = affinity.cta;
        document.getElementById("state-8-img").setAttribute("src", `img/${vehicle_definition.vehicle_title}-color-${affinity.color}-main.jpg`);
        // Use new display name
        document.getElementById("state-8-title").innerHTML = `${vehicle_definition.display_name}`;
        document.getElementById("state-8-price").innerHTML = `From $${numberWithCommas(vehicle_definition.base_price)}`;
    }

    function initStage3StartScreen(c){
        document.getElementById("state-17-img").setAttribute("src", `img/${c.model__c}-color-${c.color__c}-main.jpg`);
    }

    function initConfig(name, color){
        config.vehicle = name;
        config.color = color;
        const vehicle_definition = config_definition.find(item => item.vehicle_ai_title === name);
        if(vehicle_definition){
            // Updated to use Display Name
            document.getElementById("vehicle-header").innerHTML = vehicle_definition.display_name;
            document.getElementById("vehicle-subheader").innerHTML = vehicle_definition.tagline;
            Array.from(document.querySelectorAll('[data-purpose="color-img"]')).forEach(item => item.setAttribute("src", `img/${vehicle_definition.vehicle_title}-color-${config.color}-main.jpg`));
            Array.from(document.querySelectorAll('[data-purpose="interior-img"]')).forEach(item => item.setAttribute("src", `img/${vehicle_definition.vehicle_title}-interior-${vehicle_definition.interior_options[0].option_base_name}-main.jpg`));
            document.getElementById("co-engine").innerHTML = vehicle_definition.engine_options[0].option_name;
            document.getElementById("co-battery").innerHTML = vehicle_definition.battery_options[0].option_name;
            document.getElementById("co-color").innerHTML = vehicle_definition.color_options.find(item => item.option_base_name === config.color).option_name;
            document.getElementById("co-interior").innerHTML = vehicle_definition.interior_options[0].option_name;
            document.getElementById("co-image-engine").setAttribute("src", `img/${vehicle_definition.vehicle_title}-engine-${vehicle_definition.engine_options[0].option_base_name}-mini.jpg`);
            document.getElementById("co-image-battery").setAttribute("src", `img/${vehicle_definition.vehicle_title}-battery-${vehicle_definition.battery_options[0].option_base_name}-mini.jpg`);
            document.getElementById("co-image-color").setAttribute("src", `img/${vehicle_definition.vehicle_title}-color-${config.color}-mini.jpg`);
            document.getElementById("co-image-interior").setAttribute("src", `img/${vehicle_definition.vehicle_title}-interior-${vehicle_definition.interior_options[0].option_base_name}-mini.jpg`);
            document.getElementById("vehicle-price").innerHTML = "$" + numberWithCommas(calculateTotal());
        } else {
            log("no vehicle definition found","initConfig","#ff3311");
        }
    }

    function initVehicleChoice(name, color){
        const vehicleListHtml = config_definition.map(item => {
            if(item.vehicle_ai_title === name)return;
            return `<div class="vehicle-card">
            <img src="img/${item.vehicle_title}-color-${color}-main.jpg" />
            <div class="vehicle-card-header">${item.display_name}</div>
            <div class="vehicle-card-price">from $${numberWithCommas(item.base_price)}</div>
            <div class="vehicle-card-stats">
            ${item.stats.map(stat => {return '<div class="vehicle-card-stat">' +
                                    '<div class="vehicle-card-stat-number">' + stat.unit + '<span>' + stat.uom + '</span></div>' +
                                    '<div class="vehicle-card-stat-description">' + stat.description + '</div>' +
                                    '</div>';
            }).join("")}
            </div>
            <button class="button-regular primary vehicle-choice-card-button" data-name="${item.vehicle_ai_title}" data-color="${color}">Configure</button>
        </div>`;
        }).join("");
        document.getElementById("vehicle-choice-host").innerHTML = vehicleListHtml;

        Array.from(document.querySelectorAll(".vehicle-choice-card-button")).forEach(button => {
            button.addEventListener("click",event => {
                initConfig(button.dataset.name, button.dataset.color);
                slideStateLeft(STATE_CONFIGURE_VEHICLE_MAIN);
                setTimeout(() => {initVehicleChoice(button.dataset.name, button.dataset.color)},300);
            });
        });
    }

    function prepConfig(item){
        const vehicle_definition = config_definition.find(item => item.vehicle_ai_title === config.vehicle);
        setOptionsList(item, vehicle_definition);
        switch (item) {
            case "engine":
                document.getElementById("optionHeader").innerHTML = "Powertrain";
                document.getElementById("option-image").setAttribute("src", `img/${vehicle_definition.vehicle_title}-engine-${config.engine}-main.jpg`);
                break;
            case "battery":
                document.getElementById("optionHeader").innerHTML = "Performance";
                document.getElementById("option-image").setAttribute("src", `img/${vehicle_definition.vehicle_title}-battery-${config.battery}-main.jpg`);
                break;
            case "color":
                document.getElementById("optionHeader").innerHTML = "Paint to Sample";
                document.getElementById("option-image").setAttribute("src", `img/${vehicle_definition.vehicle_title}-color-${config.color}-main.jpg`);
                break;
            case "interior":
                document.getElementById("optionHeader").innerHTML = "Interior";
                document.getElementById("option-image").setAttribute("src", `img/${vehicle_definition.vehicle_title}-interior-${config.interior}-main.jpg`);
                break;
        default:
                document.getElementById("optionHeader").innerHTML = "Category undefined";
                break;
        }
    }

    function setOptionsList(configItem, vehicle_definition){
        let optionsList;
        let config_choice;
        switch (configItem) {
            case "engine":
                optionsList = vehicle_definition.engine_options;
                config_choice = config.engine;
                break;
            case "color":
                optionsList = vehicle_definition.color_options;
                config_choice = config.color;
                break;
            case "battery":
                optionsList = vehicle_definition.battery_options;
                config_choice = config.battery;
                break;
            case "interior":
                optionsList = vehicle_definition.interior_options;
                config_choice = config.interior;
                break;
            default:
                break;
        }
        const optionsListHtml = optionsList.map(item => {
            return `<div class="button-border${item.option_base_name === config_choice ? " button-border-selected" : ""}" data-option="${item.option_base_name}">
            <div class="button-content">
                <img class="circle-icon" src="img/${vehicle_definition.vehicle_title}-${configItem}-${item.option_base_name}-mini.jpg" />
                <div class="text-content">
                    <div class="product-name">${item.option_name}</div>
                    <div class="product-price">${item.price > 0 ? "+$" + numberWithCommas(item.price) : "Included"}</div>
                </div>
            </div>
            <div class="checkmark${item.option_base_name === config_choice ? "" : " hidden"}"></div>
            </div>`;
        }).join("");
        document.getElementById("optionsLinkList").innerHTML = optionsListHtml;
        option_buttons = Array.from(document.querySelectorAll(".button-border"));
        option_buttons.forEach(element => {
            element.addEventListener("click", event => {
                chooseOption(configItem, element.dataset.option);
            });
        })
    }

    function chooseOption(category, option){
        const vehicle_definition = config_definition.find(item => item.vehicle_ai_title === config.vehicle);
        let  optionList;
        switch (category) {
            case "engine":
                config.engine = option;
                optionList = vehicle_definition.engine_options;
                break;
            case "color":
                config.color = option;
                optionList = vehicle_definition.color_options;
                Array.from(document.querySelectorAll('[data-purpose="color-img"]')).forEach(item => item.setAttribute("src", `img/${config_definition.find(item => item.vehicle_ai_title === config.vehicle).vehicle_title}-${category}-${option}-main.jpg`));
                break;
            case "battery":
                config.battery = option;
                optionList = vehicle_definition.battery_options;
                break;
            case "interior":
                config.interior = option;
                optionList = vehicle_definition.interior_options;
                Array.from(document.querySelectorAll('[data-purpose="interior-img"]')).forEach(item => item.setAttribute("src", `img/${config_definition.find(item => item.vehicle_ai_title === config.vehicle).vehicle_title}-${category}-${option}-main.jpg`));
                break;
            default:
                break;
        }
        document.querySelector(".button-border-selected").classList.remove("button-border-selected");
        document.querySelector(".checkmark:not(.hidden)").classList.add("hidden");
        option_buttons.forEach(element => {
            if(element.dataset.option === option){
                element.classList.add("button-border-selected");
                element.querySelector(".checkmark").classList.remove("hidden");
            }
        });
        
        document.getElementById("option-image").setAttribute("src", `img/${vehicle_definition.vehicle_title}-${category}-${option}-main.jpg`);
        document.getElementById("vehicle-price").innerHTML = "$" + numberWithCommas(calculateTotal());
        document.getElementById(`co-${category}`).innerHTML = optionList.find(item => item.option_base_name === option).option_name;
        document.getElementById(`co-image-${category}`).setAttribute("src", `img/${vehicle_definition.vehicle_title}-${category}-${option}-mini.jpg`);
        trackProductBrowse(option,`${vehicle_definition.vehicle_title}-${category}-${option}-main.jpg`, category);
    }

    function calculateTotal(){
        const vehicle_definition = config_definition.find(item => item.vehicle_ai_title === config.vehicle);
        const price = vehicle_definition.base_price +
        vehicle_definition.color_options.find(item => item.option_base_name === config.color).price +
        vehicle_definition.engine_options.find(item => item.option_base_name === config.engine).price +
        vehicle_definition.interior_options.find(item => item.option_base_name === config.interior).price +
        vehicle_definition.battery_options.find(item => item.option_base_name === config.battery).price;
        return price;
    }

    function numberWithCommas(x) {
        return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    
    function getGeoLocation(){
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(successCallback, errorCallback);
        } else {
            alert("Geolocation is not supported by your browser.");
        }
        function successCallback(position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            lat = latitude;
            lon = longitude;
            geosource = "gps"
            getCityAndCountry(latitude, longitude);
        }
        function errorCallback(error) {
            log("Unable to retrieve your location.","getGeoLocation","#ff0000",true);
            alert("Unable to retrieve your location.");
        }
    }

    function getCityAndCountry(latitude, longitude) {
        const apiKey = 'a8d56d0133914288a551ce60faee4597';
        const apiUrl = `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${apiKey}&pretty=1`;
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                if (data.results.length > 0) {
                    const location = data.results[0].components;
                    city = location.city || location.town || location.village;
                    country = location.country;
                    document.getElementById("city").value = city;
                    document.getElementById("country").value = country;
                } else {
                    alert("Unable to retrieve your location details.");
                }
            })
            .catch(error => {
                log(error.message,"getCityAndCountry","#ff0000",true);
            });
    }

    function getIpGeoLocation(){
        fetch('https://ipinfo.io/json?token=6f42f132a8a574')
            .then(response => response.json())
            .then(data => {
                const loc = data.loc.split(',');
                const latitude = parseFloat(loc[0]);
                const longitude = parseFloat(loc[1]);
                lat = latitude;
                lon = longitude;
                geosource = "ip";
            })
            .catch(error => {
                log(error.message,"getIpGeoLocation","#ff0000",true);
            });
    }

    function saveCookieCore(){
        const url = proxy + 'https://electra-interactive.my.salesforce-sites.com/public/services/apexrest/csave/';
        const data = {
            "cid": cookieId,
            "survey_result" : surveyPath.join(''),
            "color_choice" : userColor, 
            "electra_color" : findClosestColor(userColor).name
        };
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => console.log("csave Response = " + data))
        .catch(error => {
            console.error('Error:', error)
            log(error.message,"saveCookieCore","#ff0000",true);
        });
    }
    
//MOTION TRACKING
let motionstate = {
    position: { x: 0, y: 0, z: 0 },
    velocity: { x: 0, y: 0, z: 0 }
};

let P = { 
    position: { x: 1, y: 1, z: 1 },
    velocity: { x: 1, y: 1, z: 1 }
};

const R = { 
    position: { x: 0.01, y: 0.01, z: 0.01 },
    velocity: { x: 0.01, y: 0.01, z: 0.01 }
};

const Q = { 
    position: { x: 0.1, y: 0.1, z: 0.1 },
    velocity: { x: 0.1, y: 0.1, z: 0.1 }
};

let lastTimestamp = null; 

let currentSpeed = 0;
let maxSpeed = 0;
let totalDistance = 0;

const gravity = { x: 0, y: 0, z: 0 };
const alpha = 0.8; 

let motionTrackingOn = false;

function startTracking() {
    console.log("start tracking");
    cookieId = SalesforceInteractions?.getAnonymousId();
    if (typeof DeviceMotionEvent.requestPermission === 'function') {
        DeviceMotionEvent.requestPermission()
            .then(permissionState => {
                if (permissionState === 'granted') {
                    motionTrackingOn = true;
                    window.addEventListener('devicemotion', handleMotionEvent);
                    startMotionTracking();
                } else {
                    alert('Permission to access device motion was denied.');
                }
            })
            .catch((error) => {
                console.error(error);
                log(error.message,"startTracking","#ff0000",true);
              });
    } else {
        motionTrackingOn = true;
        window.addEventListener('devicemotion', handleMotionEvent);
        startMotionTracking();
    }

    function startMotionTracking() {
        iot_interval_id = setInterval(() => {
            if (motionTrackingOn) {
                eventCounter = eventCounter - 1;
                
                if(mileageThreshold < Math.round(totalDistance)){
                    stopTracking();
                    return; 
                }

                if(eventCounter === 0){
                    stopTracking();
                }
                
                sendMessage("vehicle-event", JSON.stringify({
                    cid: cookieId,
                    cspeed: Math.round(currentSpeed),
                    mspeed: Math.round(maxSpeed),
                    mileage: Math.round(totalDistance),
                    dc: democohort
                }));
                sendKinesisMessage({
                    "Data": {"cid":cookieId,
                        "cspeed": Math.round(currentSpeed),
                        "mspeed":Math.round(maxSpeed),
                        "mileage": Math.round(totalDistance),
                        "timestamp": kinesisTimestamp(),
                        "event_id":crypto.randomUUID()
                    },
                    "PartitionKey": "timestamp"
                 });
            }
        }, 5000);
    }
}


function stopTracking() {
    log("stop tracking");
    window.removeEventListener('devicemotion', handleMotionEvent);
    if (iot_interval_id) {
        clearInterval(iot_interval_id);
        iot_interval_id = null;
    }
    motionTrackingOn = false;
    motionstate = {
        position: { x: 0, y: 0, z: 0 },
        velocity: { x: 0, y: 0, z: 0 }
    };
    P = { 
        position: { x: 1, y: 1, z: 1 },
        velocity: { x: 1, y: 1, z: 1 }
    };
    currentSpeed = 0;
    lastTimestamp = null;

}

function handleMotionEvent(event) {
    const acceleration = event.accelerationIncludingGravity;
    const currentTime = event.timeStamp;

    if (lastTimestamp !== null) {
        const deltaTime = (currentTime - lastTimestamp) / 1000; 
        gravity.x = alpha * gravity.x + (1 - alpha) * acceleration.x;
        gravity.y = alpha * gravity.y + (1 - alpha) * acceleration.y;
        gravity.z = alpha * gravity.z + (1 - alpha) * acceleration.z;
        const linearAcceleration = {
            x: acceleration.x - gravity.x,
            y: acceleration.y - gravity.y,
            z: acceleration.z - gravity.z
        };
        motionstate.velocity.x += linearAcceleration.x * deltaTime;
        motionstate.velocity.y += linearAcceleration.y * deltaTime;
        motionstate.velocity.z += linearAcceleration.z * deltaTime;

        const distanceMovedInStep = Math.sqrt(
            (motionstate.velocity.x * deltaTime) ** 2 +
            (motionstate.velocity.y * deltaTime) ** 2 +
            (motionstate.velocity.z * deltaTime) ** 2
        ) * 10;

        const accelMagnitude = Math.sqrt(
            linearAcceleration.x ** 2 +
            linearAcceleration.y ** 2 +
            linearAcceleration.z ** 2
        );
        if (accelMagnitude < 0.1) {
            motionstate.velocity = { x: 0, y: 0, z: 0 };
        } else {
            totalDistance += distanceMovedInStep;
        }

        P.position.x += Q.position.x;
        P.position.y += Q.position.y;
        P.position.z += Q.position.z;

        P.velocity.x += Q.velocity.x;
        P.velocity.y += Q.velocity.y;
        P.velocity.z += Q.velocity.z;

        const K = { 
            position: {
                x: P.position.x / (P.position.x + R.position.x),
                y: P.position.y / (P.position.y + R.position.y),
                z: P.position.z / (P.position.z + R.position.z)
            },
            velocity: {
                x: P.velocity.x / (P.velocity.x + R.velocity.x),
                y: P.velocity.y / (P.velocity.y + R.velocity.y),
                z: P.velocity.z / (P.velocity.z + R.velocity.z)
            }
        };

        motionstate.position.x += K.position.x * (linearAcceleration.x - motionstate.position.x);
        motionstate.position.y += K.position.y * (linearAcceleration.y - motionstate.position.y);
        motionstate.position.z += K.position.z * (linearAcceleration.z - motionstate.position.z);

        motionstate.velocity.x += K.velocity.x * (linearAcceleration.x - motionstate.velocity.x);
        motionstate.velocity.y += K.velocity.y * (linearAcceleration.y - motionstate.velocity.y);
        motionstate.velocity.z += K.velocity.z * (linearAcceleration.z - motionstate.velocity.z);

        P.position.x *= (1 - K.position.x);
        P.position.y *= (1 - K.position.y);
        P.position.z *= (1 - K.position.z);

        P.velocity.x *= (1 - K.velocity.x);
        P.velocity.y *= (1 - K.velocity.y);
        P.velocity.z *= (1 - K.velocity.z);
        currentSpeed = Math.sqrt(motionstate.velocity.x ** 2 + motionstate.velocity.y ** 2 + motionstate.velocity.z ** 2) * 3.6;

        if (currentSpeed < 0.05) {
            currentSpeed = 0;
        }
        if (currentSpeed > maxSpeed) {
            maxSpeed = currentSpeed;
        }
        document.getElementById('metric-cspeed').textContent = currentSpeed.toFixed(2);
        document.getElementById('metric-mspeed').textContent = maxSpeed.toFixed(2);
        document.getElementById('metric-odometer').textContent = totalDistance.toFixed(2);
    }
    lastTimestamp = currentTime;
}

function trackProductBrowse(product,productId,category) {
    if(SalesforceInteractions){
        SalesforceInteractions.sendEvent({
            interaction : {
                name : SalesforceInteractions.CatalogObjectInteractionName.ViewCatalogObject,
                catalogObject: { 
                  type : "Product", 
                  id : productId,
                  attributes: {
                    name: product,
                    category: category,
                    sku: productId
                  }
                }
            }
        })
    } else {
        log("SalesforceInteractions Script could not be loaded","consent","#ff0000",true);
        document.getElementById("error").innerHTML = "SalesforceInteractions Script could not be loaded";
            setState(STATE_ERROR);
        response = false;
    }    
}

const colors = [
    { name: "white", hex: "#f0f0f0" },
    { name: "blue", hex: "#0a264e" },
    { name: "green", hex: "#61835e" },
    { name: "black", hex: "#000000" },
    { name: "orange", hex: "#fb743b" },
    { name: "bluesilver", hex: "#a3b7cf" },
  ];
  
  function hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
  }
  
  function colorDistance(c1, c2) {
    return Math.sqrt(
      Math.pow(c1.r - c2.r, 2) +
      Math.pow(c1.g - c2.g, 2) +
      Math.pow(c1.b - c2.b, 2)
    );
  }
  
  function findClosestColor(userColorHex) {
    const userColorRgb = hexToRgb(userColorHex);
    let closestColor = null;
    let minDistance = Infinity;
    colors.forEach((color) => {
      const currentColorRgb = hexToRgb(color.hex);
      const distance = colorDistance(userColorRgb, currentColorRgb);
      if (distance < minDistance) {
        minDistance = distance;
        closestColor = color;
      }
    });
    return closestColor;
  }

  function initEmbeddedMessaging() {
    try {
        embeddedservice_bootstrap.settings.language = 'en_US'; 
        embeddedservice_bootstrap.init(
            '00DWz000001ujQ5',
            'electra_website',
            'https://electra-interactive.my.site.com/ESWelectrawebsite1732982177229',
            {
                scrt2URL: 'https://electra-interactive.my.salesforce-scrt.com'
            }
        );
    } catch (err) {
        console.error('Error loading Embedded Messaging: ', err);
    }
    };
});