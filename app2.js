/* POPUP 4 clearing form when user clicks close button courtesy of "chatGPT" */
// document.addEventListener('DOMContentLoaded', function () {
//     const scheduleButton = document.querySelector('.schedule_finish');
//     const timeSelect = document.getElementById('schedule-time');
//     const formInputs = document.querySelectorAll('.info-form input');
//     const calendarButtons = document.querySelectorAll('.sch-btn');

//     function validateForm() {
//         const timeSelected = timeSelect.value !== 'select';
//         const allInputsFilled = Array.from(formInputs).every(input => input.value.trim() !== '');
//         const dateSelected = Array.from(calendarButtons).some(btn => btn.classList.contains('check'));

//         console.log('Inputs filled:', allInputsFilled, 'Date selected:', dateSelected, 'Time selected:', timeSelected);

//         scheduleButton.disabled = !(timeSelected && allInputsFilled && dateSelected);
//     }

//     timeSelect.addEventListener('change', validateForm);
//     formInputs.forEach(input => input.addEventListener('input', validateForm));
    
//     calendarButtons.forEach(btn => {
//         btn.addEventListener('click', function () {
//             calendarButtons.forEach(b => b.classList.remove('check'));
//             btn.classList.add('check');
//             validateForm();
//         });
//     });

//     const popup5Close = document.querySelector('.popup4-close');
//     if (popup5Close) {
//         popup5Close.addEventListener('click', function () {
//             timeSelect.selectedIndex = 0;
//             formInputs.forEach(input => input.value = '');
//             calendarButtons.forEach(b => b.classList.remove('check'));
//             validateForm();
//         });
//     }

//     // Initial check
//     validateForm();
// });

//enable active/ disable nonactive links
// document.addEventListener('DOMContentLoaded', function () {
//     const currentUrl = window.location.href;

//     document.querySelectorAll('a services.html').forEach(link => {
//       if (link.href === currentUrl) {
//         link.classList.add('active');
//       }
//     });
//   });

//TOP PAGE NOTICE ALERT
// const noticeAlertDiv = document.querySelector('.noticeAlert');
// const noticePar = document.createElement('p');
//   noticePar.classList.add('notice_par');
//   // noticePar.textContent("PLEASE NOTE: Peter's Appliance will be closed NOV 19th 2025 to DEC 8th 2025, Last call for ordering parts will be NOV 9th 2025. Sorry For the inconvenience");
//   noticePar.textContent = "🔔 Notice: Peter’s Appliance will be closed Nov 19 – Dec 8, 2025.Last day to order parts: Nov 9, 2025.Thank you for your understanding!";

// document.addEventListener('DOMContentLoaded', () => {
//   const noticeAlertDiv = document.querySelector('.notice_alert');
//   const noticePar = document.createElement('p');
//   noticePar.classList.add('notice_par');
//   // noticePar.textContent("PLEASE NOTE: Peter's Appliance will be closed NOV 19th 2025 to DEC 8th 2025, Last call for ordering parts will be NOV 9th 2025. Sorry For the inconvenience");
//   noticePar.textContent = "🔔 Notice: Peter’s Appliance will be closed Nov 19 – Dec 8, 2025. Last day to order parts: Nov 9, 2025. Thank you for your understanding!";
// // noticeAlertDiv.append(noticePar);
// const noticeClose = document.createElement('p');
// noticeClose.classList.add('noticeClose');
// noticeClose.innerHTML = '<span>&times;</span>';
// noticeAlertDiv.append(noticePar, noticeClose);
// // alert("The DOM is fully loaded!");

// //Notice Close Btn
// noticeClose.addEventListener('click', () => {
//   noticeAlertDiv.style.display = 'none';
// });
// });

document.addEventListener('DOMContentLoaded', function () {
    const currentUrl = window.location.href;

    // Highlight About, Pricing, Blog, Testimonials (top nav)
    const topNavLinks = document.querySelectorAll('.nav-li > a');
    topNavLinks.forEach((link) => {
      if (link.href === currentUrl) {
        link.classList.add('active');
      }
    });

    // Highlight active service links (but don’t disable)
    const urlParams = new URLSearchParams(window.location.search);
    const currentService = urlParams.get('service');

    if (currentService) {
      document.querySelectorAll('a[href*="services.html?service="]').forEach((link) => {
        if (link.href.includes(currentService)) {
          link.classList.add('active');
        }
      });
    }
  });

const dropList = document.querySelector('.drop-down');
console.log(dropList);
const closeSideBtn = document.querySelector('.close');
const sidebar = document.querySelector('.sidebar');
console.log(closeSideBtn);

dropList.addEventListener('click', function() {
    sidebar.classList.toggle('show-sidebar');
    // if (!dropList.classList.contains('drop-down-rotate')) {
    dropList.classList.toggle('drop-down');
    dropList.classList.toggle('drop-down-rotate');
});

closeSideBtn.addEventListener('click', () => {
    console.log('close button clicked');
    if (sidebar.classList.contains('show-sidebar')) {
        sidebar.classList.toggle('show-sidebar');
    } else if (!sidebar.classList.contains('show-sidebar')) {
        sidebar.classList.toggle('show-sidebar');
    }
})
// document.addEventListener('DOMContentLoaded', function () {
//     const dropList = document.querySelector('.drop-down');
//     const closeBtn = document.querySelector('.close-btn');
//     const sidebar = document.querySelector('.sidebar');

//     if (dropList && sidebar) {
//         dropList.addEventListener('click', function () {
//             sidebar.classList.toggle('show-sidebar');
//             dropList.classList.toggle('drop-down');
//             dropList.classList.toggle('drop-down-rotate');
//         });
//     }

//     if (closeBtn && sidebar && dropList) {
//         closeBtn.addEventListener('click', function () {
//             sidebar.classList.remove('show-sidebar');
//             dropList.classList.toggle('drop-down-rotate');
//         });
//     }
// });


//nav arrow links function
const svg_arrow = document.querySelector('.svg-arrow');
// const nav_link_arrow = document.querySelector('.nav-li');
const services_link = document.querySelector('.nav-li .services-link');
const arr_links = document.querySelector('.arrow-links');
// console.log(nav_link_arrow);
// nav_link_arrow.addEventListener('click', function() {
//     console.log(arr_links);
//     // arr_links.classList.add('show-links');
//     // svg_arrow.style.rotate = '90deg';
// });

// const nav_links = document.querySelector('.nav-li > a');

document.addEventListener('click', (e) => {
    const isClosest = e.target.closest('.nav-li .services-link');

    if (!isClosest && arr_links.classList.contains('show-links')) {
        arr_links.classList.remove('show-links');
        svg_arrow.style.rotate = '0deg';
    } 
    // else if (nav_links) {
    //     arr_links.classList.add('show-links');
    // }
})

arr_links.addEventListener('click', function(e) {
    e.stopPropagation();
})
// document.querySelectorAll('.nav-li > a').forEach(link => {
//     link.addEventListener('click', function (event) {
//         event.stopPropagation();
//     })
// })

services_link.addEventListener('click', function() {
    // console.log(arr_links)
    // arr_links.classList.add('show-links');

    // const target = e.target;
    // if (target.closest('.services-link').length == 0) {
    //     arr_links.classList.remove('show-links');
    // }

    // const isClosest = e.target.closest('.nav-li .services-link');

    // if (!isClosest && arr_links.classList.contains('show-links')) {
    //     arr_links.classList.remove('show-links');
    // }

    if (arr_links.classList.contains('show-links')) {
        arr_links.classList.toggle('show-links');
        svg_arrow.style.rotate = '0deg';
    } else if (!arr_links.classList.contains('show-links')) {
        arr_links.classList.toggle('show-links');
        svg_arrow.style.rotate = '90deg';
    }
});

/* loop through all services */
const allServicesBtn = document.querySelectorAll('.services-btn');
const allServiceLists = document.querySelectorAll('.services-list');


// llServicesBtn.forEach((service) => {
//     service.addEventListener('click', function(e) {
//         const shift = e.currentTarget;

//         // if (shift !== e.currentTarget) {
            
//         // }
//         if (shift.classList.contains('services-btn')) {
//             // console.log(service)
//             llServiceLists.forEach((list) => {
//                 if (list.previousElementSibling === shift) {
//                     if (list.classList.contains('show-service')) {
//                         list.classList.toggle('show-service');
//                     } else if (!list.classList.contains('show-service')) {
//                         list.classList.toggle('show-service');
//                     }
//                     // list.classList.toggle('show-service');
//                     console.log(list);
//                 }
//                 if (list.previousElementSibling !== e.currentTarget) {
//                     // console.log(shift);
//                     list.classList.remove('show-service');
//         }
//                 // list.addEventListener('click')
//                 // if (list.classList.contains('show-service')) {
//                 //     list.classList.toggle('show-service');
//                 // } else (!list.classList.contains('show-service'))
//                 //     list.classList.toggle('show-service');
//                 // console.log(list.previousElementSibling);
//             });
//         }
//         // if (allServiceLists.classList.contains('show-service')) {
//         //     allServiceLists.classList.toggle('show-service');
//         // } else if (!allServiceLists.classList.contains('show-service')) {
//         //     allServiceLists.classList.toggle('show-service');
//         // }
//     });
// })

//LOOP THROUGH NEW SERVICES LIST
// allServicesBtn.forEach((btn) => {
//     btn.addEventListener('click', function(e) {
//         const targetClass = e.currentTarget.dataset.target;
//         const matchingList = document.querySelector(`.${targetClass}`);

//         allServiceLists.forEach((list) => {
//             if (list !== matchingList) {
//                 list.classList.remove('show-service');
//             }
//         });

//         if (matchingList) {
//             matchingList.classList.toggle('show-service');
//         }
//     });
// });

/* Dryer service dropdown */
// const dryerBtn = document.querySelector('.dryer-dropdown');
// const dryer_list = document.querySelector('.dryer-service1');

// dryerBtn.addEventListener('click', function() {
//     if (dryer_list.classList.contains('show-service')) {
//         dryer_list.classList.toggle('show-service');
//     } else if (!dryer_list.classList.contains('show-service')) {
//         dryer_list.classList.toggle('show-service');
//     }
// });

/* fridge service dropdown */
// const fridgeBtn = document.querySelector('.fridge-dropdown');
// const fridge_list = document.querySelector('.fridge-service1');
    
//     fridgeBtn.addEventListener('click', function() {
//     if (fridge_list.classList.contains('show-service')) {
//         fridge_list.classList.toggle('show-service');
//     } else if (!fridge_list.classList.contains('show-service')) {
//         fridge_list.classList.toggle('show-service');
//     }
// });

/* washer service dropdown */



const ctaBtn = document.querySelector('.cta-btn');
const scheduleDiv = document.querySelector('.schedule-header');
// const body = document.getElementsByTagName('body')[0];
// const popup = document.createElement('div');
// popup.classList.add('popup');
const pop_overlay = document.querySelector('.popup-overlay');
const popup = document.querySelector('.popup');
const popup2 = document.querySelector('.popup2');
console.log(ctaBtn);

if (ctaBtn) {
  // const now = new Date();

  //SCHEDULE NOTICE ALERT SCHEDULE BUTTON
// ctaBtn.addEventListener('click', () => {
//   const alertContainer = document.createElement('div');
//   alertContainer.classList.add('alert-box');
//     const para = document.createElement('p');
//     const closePara = document.createElement('p');
//     closePara.classList.add('noticeClose');
//     // closePara.textContent = '&times;';
//     // closePara.textContent = "x";
//     closePara.innerHTML = '<span>&times;</span>';
//     para.append(closePara);
//     para.classList.add('AlertPar');
//     para.textContent = "🔔 Notice: Peter’s Appliance will be closed Nov 19 – Dec 8, 2025. Last day to order parts: Nov 9, 2025. Thank you for your understanding!";
//     alertContainer.append(para, closePara);
//     if (scheduleDiv) {
//     scheduleDiv.append(alertContainer);
//     }
//     //ALERT CLOSE BTN
//     closePara.addEventListener('click', () => {
//       alertContainer.style.display = 'none';
//     })
// });


  

ctaBtn.addEventListener('change', () => {
    popup.style.display = 'block';
    // popup.classList.add('showPopup');
    // pop_overlay.style.display = 'block';

    //IMG
    const imgDiv = document.createElement('img');
    imgDiv.classList.add('popup-img');
    imgDiv.src = "images/Absolute_Appliances-removebg-preview.png";

    //CLOSE BUTTON
    const closeBtn = document.createElement('p');
    closeBtn.textContent = 'x';
    closeBtn.classList.add('close');
    closeBtn.style.color = 'rgb(0, 0, 0)';

    closeBtn.addEventListener('click', () => {
        // console.log('Hello');
        popup.style.display = 'none';
    });

    //POPUP DIV FLEX BOX
    const popupDiv = document.createElement('div');
    popupDiv.classList.add('flex-box');
    popupDiv.append(imgDiv, closeBtn);
    popup.append(popupDiv);

    scheduleDiv.append(popup);

    //TITLE
    const locationTitle = document.createElement('p');
    locationTitle.classList.add('location-title');
    locationTitle.style.color = 'rgb(0, 0, 0)';
    locationTitle.textContent = "Tell us where you're located";
    popup.append(locationTitle);

    //SVG
    const locationDiv = document.createElement('div');
    locationDiv.setAttribute('id', 'location');
    popup.append(locationDiv);
    // var newSvg = document.getElementById('location');
    // const locationDiv = document.createElement('div');
    // locationDiv.setAttribute('id', 'location');
    // const newSvg = document.createElement('div');
    var newSvg = document.getElementById('location');
    newSvg.outerHTML += '<svg class="location-marker" xmlns="http://www.w3.org/2000/svg" height="14" width="10.5" viewBox="0 0 384 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#e60f24" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>';
    // locationDiv.append(newSvg);
    // locationDiv.append(newSvg);
    // popup.append(locationDiv);
    popup.append(newSvg);

    //ZIP
    const zip = document.createElement('p');
    zip.classList.add('zip');
    zip.textContent = 'Zip/Postal Code';
    zip.style.color = 'rgb(0, 0, 0)';
    popup.append(zip);

    //INPUT ELEMENT
    const input = document.createElement('input');
    input.classList.add('input');
    input.setAttribute('placeholder', 'address here');

    //BUTTON
    const scheduleBtn = document.createElement('button');
    scheduleBtn.classList.add('schedule-btn');
    scheduleBtn.textContent = "GO";

    //CONTAINER DIV FOR INPUT AND BUTTON
    const addressDiv = document.createElement('div');
    addressDiv.classList.add('addressDiv');
    addressDiv.append(input, scheduleBtn);

    popup.append(addressDiv);
});


const popupOverlay = document.querySelector('.popup-overlay');
//UNCOMMENT THIS CODE BELOW TO ENABLE THE POPUPS FOR SCHEDULING ON DEC 8th, 2025
ctaBtn.addEventListener('click', () => {
    // popup.style.display = 'block';
    // scheduleDiv.style.display = 'block';
    if (popupOverlay) {
    popup.classList.add('showPopup');
    popupOverlay.style.display = 'block';
    scheduleBtn.setAttribute('disabled', true);
    scheduleBtn.classList.add('disabled');
    }
    // console.log('Hello');
    // body.style.height = '100%';
    // body.style.backgroundColor = 'rgb(128, 128, 128, 0.5)';
    // body.style.overflow = 'hidden';
    
    // body.classList.add('body');

    // scheduleDiv.classList.add('body');
    // body.style.backgroundColor = 'rgb(128, 128, 128, 0.5)';

    // const closeBtn = document.querySelector('.close');
    // closeBtn.textContent = '&times;';
    // closeBtn.innerHTML = '<span class="close-button">&times;</span>'
    // closeBtn.textContent = 'x';
    // closeBtn.classList.add('close');
    // closeBtn.style.color = 'rgb(0, 0, 0)';
    // popup.append(closeBtn);

    // closeBtn.addEventListener('click', () => {
    //     // div.style.display = 'none';
    //     console.log('Hello');
    // })

//     const close = document.querySelector('.close');
// //     // console.log(close);
//     close.addEventListener('click', () => {
//         // popup.style.display = 'none';
        
//     })

});
//UNCOMMENT THIS CODE ABOVE TO ENABLE THE POPUPS FOR SCHEDULING ON DEC 8th, 2025

const closeBtn = document.querySelector('.popup-close');
    // console.log(closeBtn);
    // if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        // popup.style.display = 'none';
        popup.classList.remove('showPopup');
        const pop1_form = document.querySelector('form');
        pop1_form.reset();
        popupOverlay.style.display = 'none';
        // popup2.classList.remove('showPopup');
    //     body.style.height = '0';
    // body.style.backgroundColor = 'none';
    // body.style.overflow = 'visable';
    // scheduleDiv.classList.remove('body');
// body.classList.remove('body');    
    });

    // }
    //schedule button functionality
  const input = document.querySelector('.input');
// const popup = document.querySelector('.popup');
const scheduleBtn = document.querySelector('.schedule-btn');
const form = document.querySelector('form');

const error = document.createElement('p');
error.classList.add('error');

const validZipCodes = ['92530', '92531', '92532', '92543', '92544', '92562', '92563', '92570', '92571', '92584', '92585', '92586', '92587', '92591', '92592','92595', '92596'];

// Disable button by default
scheduleBtn.setAttribute('disabled', true);
scheduleBtn.classList.add('disabled');

// scheduleBtn.addEventListener('submit', function(e) {
//     e.preventDefault();
// })

form.addEventListener('submit', function(e) {
    e.preventDefault();
});

input.addEventListener('input', () => {
  const value = input.value.trim();

  // Clear previous error
  error.textContent = '';
  if (popup.contains(error)) {
    popup.removeChild(error);
  }

  // Don't validate yet if less than 5 digits
  if (value.length < 5) {
    scheduleBtn.setAttribute('disabled', true);
    scheduleBtn.classList.add('disabled');
    return;
  }

  // Only proceed when exactly 5 digits are entered
  if (value.length === 5 && !isNaN(value)) {
    if (!validZipCodes.includes(value)) {
      error.textContent = '*This zip code is not eligible';
      popup.appendChild(error);
      scheduleBtn.setAttribute('disabled', true);
      scheduleBtn.classList.add('disabled');
    } else {
      // ✅ Valid ZIP
      scheduleBtn.removeAttribute('disabled');
      scheduleBtn.classList.remove('disabled');
    }
  }
});

// // Input for popup form
// const zipForm = document.querySelector('.sch-zip');
// const thirdSectionForm = document.querySelector('.third-section');
// const scheduleFinishBtn = popup4.querySelector('.schedule-finish');
// console.log(scheduleFinishBtn)
// zipForm.addEventListener('input', () => {
//     const value = zipForm.value.trim();
//       // Clear previous error
//   error.textContent = '';
//   if (thirdSectionForm.contains(error)) {
//     thirdSectionForm.removeChild(error);
//   }

//   // Don't validate yet if less than 5 digits
//   if (value.length < 5) {
//     scheduleFinishBtn.setAttribute('disabled', true);
//     scheduleFinishBtn.classList.add('disabled');
//     console.log(scheduleFinishBtn)
//     return;
//   }
// console.log(scheduleFinishBtn)
//      if (value.length === 5 && !isNaN(value)) {
//         if (!validZipCodes.includes(value)) {
//              error.textContent = '*This zip code is not eligible';
//              thirdSectionForm.appendChild(error);
//              scheduleFinishBtn.setAttribute('disabled', true);
//              scheduleFinishBtn.classList.add('disabled');
//         }

//      }
// });
// console.log(scheduleFinishBtn)


// Real-time input validation against allowed ZIPs
// input.addEventListener('input', () => {
//   const value = input.value.trim();
//   const normalizedValue = value.padStart(5, '0'); // pad to 5 digits if needed

//   // Clear previous error
// //   popup.innerHTML = '';
//   error.textContent = '';

//   // If not 5-digit number
//   if (normalizedValue.length !== 5 || isNaN(normalizedValue)) {
//     scheduleBtn.setAttribute('disabled', true);
//     scheduleBtn.classList.add('disabled');
//     return;
//   }

//   // If not in allowed ZIP list
//   if (!validZipCodes.includes(normalizedValue)) {
//     error.textContent = '*This zip code is not eligible';
//     popup.appendChild(error);
//     scheduleBtn.setAttribute('disabled', true);
//     scheduleBtn.classList.add('disabled');
//     return;
//   }

//   // ✅ Valid and allowed ZIP
//   scheduleBtn.removeAttribute('disabled');
//   scheduleBtn.classList.remove('disabled');
// });

// // Form submit handler
// form.addEventListener('submit', function (e) {
//   e.preventDefault();

//   const value = input.value.trim();
//   const normalizedValue = value.padStart(5, '0');

//   // Clear errors
//   popup.innerHTML = '';
//   error.textContent = '';

//   if (!validZipCodes.includes(normalizedValue)) {
//     error.textContent = '*This zip code is not eligible';
//     popup.appendChild(error);
//     scheduleBtn.setAttribute('disabled', true);
//     scheduleBtn.classList.add('disabled');
//     return;
//   }

//   // ✅ Passed all validation — allow submission
//   console.log('form submitted with:', normalizedValue);
// });



// 👉 Setup click handler (for testing)
scheduleBtn.addEventListener('click', () => {
  console.log("Button clicked");
  console.log("Input value:", input.value);
});

// 👉 Single keydown handler
// input.addEventListener('keydown', (e) => {
//   const key = e.key;

  // Allow delete/backspace to clear errors
//   if (key === 'Backspace' || key === 'Delete') {
//     error.textContent = '';
//     error.classList.remove('error');
//     popup.classList.remove('error');
//     scheduleBtn.removeAttribute('disabled');
//     scheduleBtn.classList.remove('disabled');
//     return;
//   }

  //Check for numbers greater than 1 and lower than 5
//   if (input.value.length >= 1 && input.value.length <= 6) {
//     console.log(input.value.length);
//     scheduleBtn.classList.add('disabled');
//     scheduleBtn.setAttribute('disabled', true);
//   }

  // Check for non-numeric input
//   if (isNaN(key)) {
//     error.textContent = '*Please enter a valid zipcode';
//     popup.appendChild(error);
//     popup.classList.add('error');
//     scheduleBtn.setAttribute('disabled', true);
//     scheduleBtn.classList.add('disabled');
//     return;
//   }

  // Check for input length
//   if (!isNaN(input.value) && input.value.length >= 5) {
//     error.textContent = 'max limit reached';
//     popup.appendChild(error);
//     popup.classList.add('error');
//     scheduleBtn.setAttribute('disabled', true);
//     scheduleBtn.classList.add('disabled');
//     return;
//   }

  // Valid input
//   error.textContent = '';
//   popup.classList.remove('error');
//   scheduleBtn.removeAttribute('disabled');
//   scheduleBtn.classList.remove('disabled');
// });

// 👉 Input cleanup handler
// input.addEventListener('input', () => {
//   if (input.value.trim() === '' || input.value.trim() <= 6) {
//     scheduleBtn.classList.add('disabled');
//     scheduleBtn.setAttribute('disabled', true);
//     error.classList.add('error');
//     error.textContent = '*Input is required';
//     popup.appendChild(error);
//   }

    //  const value = input.value.trim();

  // Clear any existing errors
//   error.textContent = '';
//   error.classList.remove('error');
//   popup.classList.remove('error');

//   if (value === '' || value.length < 5 || isNaN(value)) {
//     scheduleBtn.classList.add('disabled');
//     scheduleBtn.setAttribute('disabled', true);
//     error.textContent = '*Please enter a valid 5-digit zipcode';
//     error.classList.add('error');
//     popup.appendChild(error);
//   } else {
//     scheduleBtn.classList.remove('disabled');
//     scheduleBtn.removeAttribute('disabled');
//   }
// });

//REVEALING ELEMENTS ON SCROLL
window.addEventListener('scroll', reveal)

function reveal() {
    const revealEl = document.querySelectorAll(".reveal");

    for (let i = 0; i < revealEl.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = revealEl[i].getBoundingClientRect().top;
        const revealpoint = 150;

        if (revealTop < windowHeight - revealpoint) {
            revealEl[i].classList.add('active')
        } 
        // else {
        //     revealEl[i].classList.add('active');
        //     // console.log('not active');
        // }
    }
}

reveal();

/* schedule button popup new window */
// scheduleBtn.addEventListener('click', function() {
//     console.log("hello")
// })
// const popup2 = document.querySelector('.popup2');
const highlightRemoval = document.querySelectorAll('.btn-icon');
const popup2_close = document.querySelector('.popup2-close');
const schedule_popup_btn = document.querySelector('.schedule-btn');
// pop2_btn.setAttribute('disabled', true);
//     pop2_btn.classList.add('disabled');
schedule_popup_btn.addEventListener('click', function() {
    popup.classList.remove('showPopup');
    popup2.classList.add('showPopup');
    //  pop2_btn.setAttribute('disabled', true);
    // pop2_btn.classList.add('disabled');
})

popup2_close.addEventListener('click', function() {
    popup2.classList.remove('showPopup');
    popupOverlay.style.display = 'none';
    // body.classList.remove('body');
    const pop1_form = popup.querySelector('form');
    pop1_form.reset();
    // console.log(pop1_form);
    // iconDiv.classList.remove('checked');
    // highlightRemoval.classList.toggle('checked');
    highlightRemoval.forEach((c) => {
        c.classList.remove('checked');
        // counterDiv.classList.remove('showCounter');
        // MAX_COMPONENTS = 0;
        //     console.log('max-components: ', MAX_COMPONENTS);
        //     // popup3.remove(appliance_div);
        //     appliance_div.remove(iconDiv);
        // MAX_COMPONENTS = 0
        // console.log('max-components: ', MAX_COMPONENTS);
        // console.log('max-components minus 2: ', MAX_COMPONENTS - 2);
        // if (counterDiv && MAX_COMPONENTS === 2) {
        //     counterDiv.classList.remove('showCounter');
        //     MAX_COMPONENTS = 0;
        //     console.log('max-components: ', MAX_COMPONENTS);
        //     // appliance_div.remove(iconDiv);
        //     // componentToRemove.remove();
        // } 
        // else {
        //     c.classList.add('checked');
        // }

        // else if (!counterDiv && selectedComponents.size <= MAX_COMPONENTS) {
        //     counterDiv.classList.add('showCounter')
        // }
    })
    document.querySelectorAll('.popup3 .appliance-container > div').forEach((component) => {
        component.remove();
    })
    // popup3.remove(appliance_div);
    // document.querySelector('.appliance-container').remove();

    selectedComponents.clear();

    const counterDiv = document.querySelector('.counterDiv');
    if (counterDiv) {
        counterDiv.classList.remove('showCounter');
    }
    pop2_btn.disabled = true;
    // pop2_btn.setAtrribute('disabled', true);
    // pop2_btn.classList.add('disabled');
    console.log('Reset Complete');
})

/* appliance icon functionality */
const popup3 = document.querySelector('.popup3');
const popup3_close = document.querySelector('.popup3-close')
const btn_icon = document.querySelectorAll('.btn-icon');
// const svg = document.querySelector('.svg')
const appliance_div = document.querySelector('.appliance-container');
const iconDiv = document.createElement('div');
const pDiv = document.createElement('p');
const text_Area = document.createElement('textArea');

const brand = document.createElement('input');
const model = document.createElement('input');
// const nextBtn = document.querySelector('.next');
const pop2_btn = document.querySelector('.pop2_btn');

let MAX_COMPONENTS = 2;
let selectedComponents = new Set();

const applianceDiv = document.querySelector('.appliance-container');
const counterDiv = document.querySelector('.counterDiv');

if (pop2_btn) pop2_btn.disabled = true, pop2_btn.classList.add('disabled'); 
document.querySelectorAll('.btn-icon').forEach((btn) => {
    btn.addEventListener('click', function (e) {
        const key = e.currentTarget.value;

        // REMOVE
        if (selectedComponents.has(key)) {
            selectedComponents.delete(key);
            e.currentTarget.classList.remove('checked');
            // pop2_btn.setAttribute('disabled', true);
            // pop2_btn.classList.add('disabled');
            if (e.currentTarget && selectedComponents.size < 1) {
                console.log('checked');
                pop2_btn.classList.add('disabled');
            }
            // if (!e.currentTarget.classList.contains('checked')) {
            //     pop2_btn.setAttribute('disabled', true);
            //     pop2_btn.classList.add('disabled');
            // } else {
            //     pop2_btn.removeAttribute('disabled');
            //     pop2_btn.classList.remove('disabled');
            // }

            const componentToRemove = document.querySelector(`.component-${key}`);
            if (componentToRemove) componentToRemove.remove();

            if (counterDiv) counterDiv.classList.remove('showCounter');
        } else {
            // BLOCK if over limit
            if (selectedComponents.size >= MAX_COMPONENTS) {
                if (counterDiv) counterDiv.classList.add('showCounter');
                return;
            }

            // ADD
            selectedComponents.add(key);
            e.currentTarget.classList.add('checked');
            // pop2_btn.setAttribute('disabled', true);
            pop2_btn.classList.remove('disabled');
            pop2_btn.removeAttribute('disabled');
            // pop2_btn.classList.removeAttribute('disabled');

            const iconDiv = document.createElement('div');
            iconDiv.classList.add(`component-${key}`, 'icon-scr');

            const img = document.createElement('img');
            img.src = `images/${key}-svgrepo-com.svg`;
            img.classList.add(`${key}-svg`, 'popup3-icon');

            const pDiv = document.createElement('p');
            pDiv.classList.add('description');
            pDiv.innerText = key;

            const brand = document.createElement('input');
            brand.classList.add('brand');
            brand.setAttribute('id', 'brand_id');
            brand.placeholder = 'Brand name';

            const model = document.createElement('input');
            model.classList.add('model');
            model.placeholder = 'model#';

            const textArea = document.createElement('textarea');
            textArea.placeholder = 'Describe your issue';
            textArea.setAttribute('maxLength', 40)

            iconDiv.append(img, pDiv, brand, model, textArea);

            [brand, model, textArea].forEach(input => {
                input.addEventListener('input', checkAllInputs);
            });

            if (typeof pop3_btn !== 'undefined' && pop3_btn) {
                iconDiv.append(pop3_btn);
            }

            applianceDiv.appendChild(iconDiv);

            if (counterDiv) counterDiv.classList.remove('showCounter');
        }

        // ✅ Always update the Next button state after add/remove
        if (pop2_btn) pop2_btn.disabled = selectedComponents.size === 0;
    });

    function checkAllInputs() {
        const allInputs = document.querySelectorAll('.popup3 input, .popup3 textArea');
        let allFilled = true;
        allInputs.forEach(input => {
            if (input.value.trim() === '') {
                allFilled = false;
            }
        });
        if (pop3_btn) pop3_btn.disabled = !allFilled;
        if (pop3_btn && allFilled) {
            pop3_btn.classList.remove('disabled');
        } else {
            pop3_btn.classList.add('disabled');
        } 
    }
});

// if (!popup2.classList.contains('showPopup')) {
//     // nextBtn.disabled = true;
//     if (nextBtn) {
//         nextBtn.disabled = selectedComponents.size === 0;
//     }
// }

// document.querySelectorAll('.btn-icon').forEach((btn) => {
//     btn.addEventListener('click', function (e) {
//         const key = e.currentTarget.value;

//         // REMOVE: If already selected
//         if (selectedComponents.has(key)) {
//             selectedComponents.delete(key);
//             e.currentTarget.classList.remove('checked');
//             // nextBtn.setAttribute('disabled', true);
//             const componentToRemove = document.querySelector(`.component-${key}`);
//             if (componentToRemove) componentToRemove.remove();

//             if (counterDiv) counterDiv.classList.remove('showCounter');
//             return;
//         }

//             // if (selectedComponents.size <= MAX_COMPONENTS) {
//             //     if (nextBtn) 
//             //     nextBtn.setAttribute('disabled', true);
//             // console.log(nextBtn);
//             // }
//             // if (selectedComponents.size <= 1) {
//             //     console.log('size is 0');
//             //     selectedComponents.size === 1;
//             //     nextBtn.setAttribute('disabled', true);

//             // }

//         // BLOCK: If too many selected
//         if (selectedComponents.size >= MAX_COMPONENTS) {
//             if (counterDiv) counterDiv.classList.add('showCounter');
//             return;
//         }

//         // DISABLE: diable next button if no components have been selected
//         // if (selectedComponents.size === 0) {
//         //     console.log(selectedComponents.size);
//         //     console.log('max-components: ', MAX_COMPONENTS);
//         //     // console.log(nextBtn);
//         //     nextBtn.setAttribute('disabled', true);
//         // }
//         // if (!selectedComponents || selectedComponents.size === 0 ) {
//         //     console.log('no selected components');
//         //     // nextBtn.setAttribute('disabled', true);
//         // } 
//         // else {
//         //     nextBtn.removeAttribute('disabled');
//         // }
//     //     if (nextBtn) {
//     //         if (selectedComponents.size > 0) {
//     //         // nextBtn.setAttribute('disabled', true);
//     //         nextBtn.removeAttribute('disabled');
//     //     } else {
//     //         nextBtn.setAttribute('disabled', true);
//     //         // nextBtn.removeAttribute('disabled');
//     //     }
//     // }
//     // if (nextBtn) {
//     //     nextBtn.disabled = selectedComponents.size === 0;
//     // }

//         // ADD: Valid new component
//         selectedComponents.add(key);
//         e.currentTarget.classList.add('checked');

//         // Build popup3 component
//         const iconDiv = document.createElement('div');
//         iconDiv.classList.add(`component-${key}`, 'icon-scr');

//         const img = document.createElement('img');
//         img.src = `images/${key}-svgrepo-com.svg`;
//         img.classList.add(`${key}-svg`, 'popup3-icon');

//         const pDiv = document.createElement('p');
//         pDiv.classList.add('description');
//         pDiv.innerText = key;

//         const brand = document.createElement('input');
//         brand.classList.add('brand');
//         brand.placeholder = 'Brand name';

//         const model = document.createElement('input');
//         model.classList.add('model');
//         model.placeholder = 'model#';

//         const textArea = document.createElement('textarea');
//         textArea.placeholder = 'Describe your issue';

//         iconDiv.append(img, pDiv, brand, model, textArea);
//         iconDiv.append(pop3_btn);
//         applianceDiv.appendChild(iconDiv);

//         // if (pop3_btn) {

//         // }

//         if (counterDiv) counterDiv.classList.remove('showCounter');

//         if (nextBtn) nextBtn.disabled = selectedComponents.size === 0;
//     });
// });

// let selectedComponents = new Set();
// const MAX_COMPONENTS = 2;

// btn_icon.forEach((btn) => {
//     btn.addEventListener('click', function (e) {
//         const key = e.currentTarget.value;
//         const applianceDiv = document.querySelector('.appliance-container');
//         const counterDiv = document.querySelector('.counterDiv');

//         if (selectedComponents.has(key)) {
//             // Deselect: remove from set, decrease count, and remove UI
//             selectedComponents.delete(key);
//         //    btn.classList.remove('checked');
//         e.currentTarget.remove('checked');

//             // const component = document.querySelector(`.component-${key}`);
//             const component = popup3.querySelector(`.component-${key}`);
//             if (component) component.remove();
           

//             if (counterDiv) counterDiv.classList.remove('showCounter');
//         } else {
//             if (selectedComponents.size >= MAX_COMPONENTS) {
//                 // Limit reached: show counter warning
//                 if (counterDiv) counterDiv.classList.add('showCounter');
//                 console.log('Maximum components selected.');
//                 return;
//             }

//             // Add to set and create the UI
//             selectedComponents.add(key);
//             e.currentTarget.classList.add('checked');

//             const iconDiv = document.createElement('div');
//             iconDiv.classList.add(`component-${key}`, 'icon-scr');

//             const img = document.createElement('img');
//             img.src = `images/${key}-svgrepo-com.svg`;
//             img.classList.add(`${key}-svg`, 'popup3-icon');

//             const pDiv = document.createElement('p');
//             pDiv.classList.add('description');
//             pDiv.innerText = key;

//             const brand = document.createElement('input');
//             brand.classList.add('brand');
//             brand.placeholder = 'Brand name';

//             const model = document.createElement('input');
//             model.classList.add('model');
//             model.placeholder = 'model#';

//             const textArea = document.createElement('textarea');
//             textArea.placeholder = 'Describe your issue';

//             iconDiv.append(img, pDiv, brand, model, textArea);
//             if (applianceDiv) applianceDiv.append(iconDiv);

//             // Hide the warning if showing
//             if (counterDiv) counterDiv.classList.remove('showCounter');
//         }
//     });
// });



// let count = 0;
// btn_icon.forEach((btn) => {
//     console.log(btn);

//     btn.addEventListener('click', function(e) {
//         let newDiv = e.currentTarget;
//         if (newDiv) {
//             // console.log(newDiv);
//             const img = document.createElement('img');
//             img.src = `images/${btn.value}-svgrepo-com.svg`;
//             img.classList.add(`${btn.value}-svg`);
//             img.classList.add('popup3-icon');
//             // popup3.append(newDiv, img);
//             // newDiv = document.createElement('textArea');
//             // newDiv.innerText = 'New Div';
//                 // iconDiv.append(img, pDiv);
//                     // iconDiv.append(img, newDiv);
//             // popup3.append(iconDiv);
//             // btn_icon.forEach((button) => {
//             const pDiv = document.createElement('p');
//             pDiv.classList.add('description');
//             // button.classList.add('description');
//             // pDiv.innerText = 'Describe your issue';
//             pDiv.innerText = `${btn.value}`;
//             // button.innerText = `${btn.value}`;
//             // pDiv.style.border = '2px solid black';
//             // pDiv.style.width = '40px'
//             // iconDiv.append(img, pDiv);

//             const brand = document.createElement('input');
//             const model = document.createElement('input');
//             const text_Area = document.createElement('textArea');
//             text_Area.placeholder = 'Describe your issue';
//             text_Area.placeholder.italics();
//             // popup3.append(pDiv, text_Area);
//             brand.classList.add('brand');
//             brand.placeholder = 'Brand name';
//             brand.placeholder.italics();
//             model.classList.add('model');
//             model.placeholder = 'model#';
//             model.placeholder.italics();
//             iconDiv.append(img, pDiv, brand, model, text_Area)
//             // })
//             // btn_icon.forEach((button) => {
//             // appliance_div.append(iconDiv, pDiv, brand, model, text_Area);
//             appliance_div.append(iconDiv);
//             popup3.append(appliance_div, pop3_btn);
            
//             // svg.classList.add('checked');
//             // div.classList.add('icons');
//             // const icondiv = document.queryS
//             // border: 2px solid rgb(63, 161, 168);
//             // iconDiv.style.border = '2px solid rgb(63, 161, 168)';
//             // btn_icon.style.border = '2px solid rgb(63, 161, 168)';
//             // btn_icon.classList.add('img');
//             const svg = document.querySelector(`.svg-${btn.value}`);
//             if (svg.classList.contains('checked')) {
//                 svg.classList.toggle('checked');
//                 count--;
//                 // popup3.remove(iconDiv);
//                 appliance_div.remove(btn);
//                 // iconDiv.remove(svg);
//                 // pDiv.remove();
//                 // text_Area.remove();
//                 // popup3.remove(e.currentTarget);
//                 // appliance_div.remove(iconDiv);
//             } else if (!svg.classList.contains('checked')) {
//                 svg.classList.toggle('checked');
//                 count++;
//                 if (count > 2) {
//                     // console.log(count);
//                     // console.log('bananza');
//                     console.log(e.currentTarget);
//                     // popup3.remove(svg.classList.contains(`${e.currentTarget}-svgrepo-com.svg`));
//                     popup3.remove(e.currentTarget);
//                     // e.currentTarget.remove();
//                     // btn.value.remove();
//                     // if (newDiv.value === e.currentTarget.value) {
//                     //     // iconDiv.remove(e.currentTarget);
//                     //     // appliance_div.remove(newDiv.value);
//                     //     // newDiv.remove();
//                     //     // iconDiv.remove();
//                     // }
//                     // appliance_div.remove(svg.classList.contains(`${e.currentTarget}-svgrepo-com.svg`))
//                     // appliance_div.remove(`${e.currentTarget}-svgrepo-com.svg`);
//                     // popup3.remove(`${e.currentTarget}-svgrepo-com.svg`);
//                     // console.log(newDiv.value);
//                     // popup3.remove(e.currentTarget);
//                     // appliance_div.remove(e.currentTarget);
//                 } 
//                 // else if (count < 2) {
//                 //     appliance_div.append(`${e.currentTarget}-svgrepo-com.svg`);
//                 // }
//             }
//                     // let count = 0;
//             // const counterDiv = document.createElement('div');
//             // const counterNote = document.createElement('p');
//             const counterDiv = document.querySelector('.counterDiv');
//             const nextBtn = document.querySelector('.next');
//             if (count >= 3) {
//                 // console.log('count is greater than 3')
//                 // const counterDiv = document.createElement('div');
//                 counterDiv.classList.add('counter-div');
//                 const counterNote = document.createElement('p');
//                 counterNote.classList.add('counter-note');
//                 // counterNote.innerText = '*Note: Maximum 3 appliances';
//                 // counterDiv.append(counterNote);
//                 popup2.append(counterDiv);
//                 svg.classList.remove('checked');
//                 count--;
//                 counterDiv.classList.add('showCounter');
//                 // iconDiv.remove(img, pDiv, brand, model, text_Area)
//                 // nextBtn.setAttribute('disabled');
//                 // popup3.remove(iconDiv, pDiv, text_Area);
//                 // popup3.remove(svg);
                
//                 // iconDiv.remove();
//                 // pDiv.remove();
//                 // text_Area.remove();
//             } else if (count < 4 && counterDiv.classList.contains('showCounter')) {
//                 // counterDiv.style.display = 'none';
//                 // counterNote.style.display = 'none';
//                 // popup2.remove(counterDiv);
//                 // counterDiv.remove(counterNote);
//                 // counterNote.innerText = '';
//                 counterDiv.classList.remove('showCounter');
                
//             }         
//             // if (svg.classList.contains('checked').length > 2) {
//             //         console.log('greater than 3');
//             //         // console.log(newDiv.length);
//             //         console.log(e.currentTarget);
//             //     }
//             // if (count == 3) {
//             //     console.log('greater than 3');
//             // }
//                 // if (svg.classList.contains('checked').length > 3 && btn_icon.length > 3) {
//                 //     console.log('greater than 3');
//                 // }   
//         } 
// //         btn_icon.forEach((div) => {
// //             const appliance_div = document.querySelector('.appliance-container');
// // const iconDiv = document.createElement('div');
// // const pDiv = document.createElement('p');
// // const text_Area = document.createElement('textArea');
// // div.append(appliance_div, iconDiv, pDiv, text_Area);
// // popup3.append(div);
// //         })
//     })

//     // btn.addEventListener('click', function() {
//     //     console.log(btn.value);

//     //     // popup2.classList.remove('showPopup');
//     //     // popup3.classList.add('showPopup');
//     //     if (btn.value) {
//     //         // console.log('Hello fridge');
//     //         // popup3.style.createElement('div');
//     //         // const appliance_div = document.querySelector('.appliance-container');
//     //         // const iconDiv = document.createElement('div');
//     //         // btn_icon.forEach((button) => {
//     //         //     console.log(button);
//     //         // })
//     //         iconDiv.classList.add('icon-scr');
//     //         const img = document.createElement('img');
//     //         img.src = `images/${btn.value}-svgrepo-com.svg`;
//     //         img.classList.add(`${btn.value}-svg`);
//     //         img.classList.add('popup3-icon');
//     //         iconDiv.append(img);
//     //         // popup3.append(iconDiv);
//     //         // btn_icon.forEach((button) => {
//     //         // const pDiv = document.createElement('p');
//     //         pDiv.classList.add('description');
//     //         // button.classList.add('description');
//     //         // pDiv.innerText = 'Describe your issue';
//     //         pDiv.innerText = `${btn.value}`;
//     //         // button.innerText = `${btn.value}`;
//     //         // pDiv.style.border = '2px solid black';
//     //         // pDiv.style.width = '40px'
//     //         const text_Area = document.createElement('textArea');
//     //         text_Area.placeholder = 'Describe your issue';
//     //         text_Area.placeholder.italics();
//     //         // popup3.append(pDiv, text_Area);
//     //         brand.classList.add('brand');
//     //         brand.placeholder = 'Brand name';
//     //         brand.placeholder.italics();
//     //         model.classList.add('model');
//     //         model.placeholder = 'model#';
//     //         model.placeholder.italics();
//     //         // })
//     //         // btn_icon.forEach((button) => {
//     //         appliance_div.append(iconDiv, pDiv, brand, model, text_Area);
//     //         popup3.append(appliance_div, pop3_btn);
//     //         // button.append(iconDiv, pDiv, brand, model, text_Area);
//     //         // popup3.append(button, pop3_btn);
//     //         // });
//     //         // const pop3_btn = document.createElement('button');
//     //         // pop3_btn.classList.add('pop3_btn');
//     //         // popup3.append(pop3_btn);
//     //         // img.src = images/`${btn.value}`-svgrepo-com.svg;

//     //         // svg.classList.add('checked');
//     //         // div.classList.add('icons');
//     //         // const icondiv = document.queryS
//     //         // border: 2px solid rgb(63, 161, 168);
//     //         // iconDiv.style.border = '2px solid rgb(63, 161, 168)';
//     //         // btn_icon.style.border = '2px solid rgb(63, 161, 168)';
//     //         // btn_icon.classList.add('img');
//     //         const svg = document.querySelector(`.svg-${btn.value}`);
//     //         if (svg.classList.contains('checked')) {
//     //             svg.classList.toggle('checked');
//     //             count--;
//     //             // popup3.remove(iconDiv);
//     //             iconDiv.remove();
//     //             pDiv.remove();
//     //             text_Area.remove();
//     //         } else if (!svg.classList.contains('checked')) {
//     //             svg.classList.toggle('checked');
//     //             count++;
                
//     //         }            
//     //        console.log(count);
//     //         // let count = 0;
//     //         // const counterDiv = document.createElement('div');
//     //         // const counterNote = document.createElement('p');
//     //         const counterDiv = document.querySelector('.counterDiv');
//     //         const nextBtn = document.querySelector('.next');
//     //         if (count >= 4) {
//     //             // console.log('count is greater than 3')
//     //             // const counterDiv = document.createElement('div');
//     //             counterDiv.classList.add('counter-div');
//     //             const counterNote = document.createElement('p');
//     //             counterNote.classList.add('counter-note');
//     //             // counterNote.innerText = '*Note: Maximum 3 appliances';
//     //             // counterDiv.append(counterNote);
//     //             popup2.append(counterDiv);
//     //             svg.classList.remove('checked');
//     //             count--;
//     //             counterDiv.classList.add('showCounter');
//     //             // nextBtn.setAttribute('disabled');
//     //         } else if (count < 5 && counterDiv.classList.contains('showCounter')) {
//     //             // counterDiv.style.display = 'none';
//     //             // counterNote.style.display = 'none';
//     //             // popup2.remove(counterDiv);
//     //             // counterDiv.remove(counterNote);
//     //             // counterNote.innerText = '';
//     //             counterDiv.classList.remove('showCounter');
                
//     //         }
//             // if (svg.classList.contains('checked') && btn_icon.length > 3) {
//             //     console.log('greater than 3');
//             // }
//             // if (svg.classList.contains('checked').length > 3 && btn_icon.length > 3) {
//             //     console.log('greater than 3');
//             // }
//     //     }
//     // })
// });
// const pop3_div = document.createElement('div');
const pop3_btn = document.createElement('button');
const pop_div = document.querySelector('.button-div');
// pop3_div.append(pop3_btn);
            pop3_btn.classList.add('pop3_btn');
            pop3_btn.textContent = 'submit';
            pop3_btn.classList.add('disabled');
            // popup3.append(pop3_div);
            // pop_div.append(pop3_btn);
            // popup3.append(pop_div);
            // appliance_div.append(pop3_btn);
            // popup3.append(pop3_btn);


// const nextBtn = document.querySelector('.next');
// nextBtn.setAttribute('disabled', true);
pop2_btn.addEventListener('click', function() {
    popup3.classList.add('showPopup');
    popup2.classList.remove('showPopup');
    // nextBtn.setAttribute('disabled', true);
});


popup3_close.addEventListener('click', function() {
    popup3.classList.remove('showPopup');
    popupOverlay.style.display = 'none';
    // body.classList.remove('body');
    const pop1_form = popup.querySelector('form');
    pop1_form.reset();
  
    popup2.classList.remove('showPopup');
   
    highlightRemoval.forEach((c) => {
        c.classList.remove('checked');

    })
    document.querySelectorAll('.popup3 .appliance-container > div').forEach((component) => {
        component.remove();
    })
    // popup3.remove(appliance_div);
    // document.querySelector('.appliance-container').remove();

    selectedComponents.clear();

    const counterDiv = document.querySelector('.counterDiv');
    if (counterDiv) {
        counterDiv.classList.remove('showCounter');
    }
    // nextBtn.disabled = true;
    console.log('Reset Complete');
})
// btn_icon.addEventListener('click', function() {
//     console.log('fridge')
// })

/* popup 4 */
const popup4 = document.querySelector('.popup4');
const submitApp = document.querySelector('.pop3_btn');


// Input for popup form
// const zipForm = document.querySelector('.sch-zip');
// // const zipForm = document.querySelector('#sch-zip');
// const thirdSectionForm = document.querySelector('.third-section');
// const scheduleFinishBtn = document.querySelector('.schedule_finish');
// console.log(scheduleFinishBtn)
// zipForm.addEventListener('input', () => {
//     const value = zipForm.value.trim();
//     console.log(value);
//       // Clear previous error
//   error.textContent = '';
//   if (thirdSectionForm.contains(error)) {
//     thirdSectionForm.removeChild(error);
//   }

//   // Don't validate yet if less than 5 digits
//   if (value.length < 5) {
//     scheduleFinishBtn.setAttribute('disabled', true);
//     scheduleFinishBtn.classList.add('disabled');
//     return;
//   }

//   // Only proceed when exactly 5 digits are entered
//   if (value.length === 5 && !isNaN(value)) {
//     if (!validZipCodes.includes(value)) {
//       error.textContent = '*This zip code is not eligible';
//       thirdSectionForm.appendChild(error);
//       scheduleFinishBtn.setAttribute('disabled', true);
//       scheduleFinishBtn.classList.add('disabled');
//     } else {
//       // ✅ Valid ZIP
//       scheduleFinishBtn.removeAttribute('disabled');
//       scheduleFinishBtn.classList.remove('disabled');
//     }
//   }
// });
// console.log(scheduleFinishBtn)

// const zipForm = document.querySelector('.sch-zip');
// const thirdSectionForm = document.querySelector('.third-section');
// const scheduleFinishBtn = document.querySelector('.schedule_finish');
// // const error = document.createElement('div');
// // error.className = 'zip-error';

// // Replace with your actual zip codes
// // const validZipCodes = ['90210', '10001', '30301']; 

// zipForm.addEventListener('input', () => {
//   let value = zipForm.value.trim();

//   // Force numeric only and max 5 digits
//   value = value.replace(/\D/g, '').slice(0, 5);
//   zipForm.value = value;

//   // Remove any existing error
//   error.textContent = '';
//   if (thirdSectionForm.contains(error)) {
//     thirdSectionForm.removeChild(error);
//   }

//   // Disable button by default
//   scheduleFinishBtn.setAttribute('disabled', true);
//   scheduleFinishBtn.classList.add('disabled');

//   // Wait until exactly 5 digits
//   if (value.length === 5) {
//     if (validZipCodes.includes(value)) {
//       // ✅ Enable button
//       scheduleFinishBtn.removeAttribute('disabled');
//       scheduleFinishBtn.classList.remove('disabled');
//     } else {
//       // ❌ Show error
//       error.textContent = '*This zip code is not eligible';
//       thirdSectionForm.appendChild(error);
//     }
//   }
// });

pop3_btn.addEventListener('click', function() {
    popup4.classList.add('showPopup');
    popup3.classList.remove('showPopup');
    // console.log('Hello pop4');
});

const popup4_close = document.querySelector('.popup4-close');

popup4_close.addEventListener('click', function() {
    popup4.classList.remove('showPopup');
    popupOverlay.style.display = 'none';
    // body.classList.remove('body');
    const pop1_form = popup.querySelector('form');
    pop1_form.reset();
    const pop4_form = popup4.querySelector('form');
    console.log(pop4_form);
    pop4_form.reset();
    const selectOpt = document.querySelector('select');
    selectOpt.value = 'select';

    sch_finish.setAttribute('disabled', true);
    sch_finish.classList.add('disabled');

    const sch_btn = popup.querySelector('.schedule-btn');
    // sch_btn.disabled = true;
    sch_btn.setAttribute('disabled', true);
    sch_btn.classList.add('disabled');
    // const pop4_form = popup4.querySelector('form');
    // pop4_form.reset();
    const highlightRemove = document.querySelector('.highlight');
    if (highlightRemove) {
    highlightRemove.classList.remove('highlight');
    }
    highlightRemoval.forEach((c) => {
        c.classList.remove('checked');
        // c.classList.remove('highlight');
    })
    document.querySelectorAll('.popup3 .appliance-container > div').forEach((component) => {
        component.remove();
    })
    // popup3.remove(appliance_div);
    // document.querySelector('.appliance-container').remove();

    selectedComponents.clear();

    const counterDiv = document.querySelector('.counterDiv');
    if (counterDiv) {
        counterDiv.classList.remove('showCounter');
    }
    // nextBtn.disabled = true;
    // checkAllInputs();
    console.log('Reset Complete');
})

//NEW CHECKALLINPUTS FUNCTION CODE FOR POP4 BTN 10/1/2025
const zipInput = document.querySelector('.popup4 .sch-zip');
const scheduleFinishBtn = document.querySelector('.popup4 .schedule_finish');
const inputs = document.querySelectorAll('.popup4 input, .popup4 select');
const phoneInput = document.querySelector('.popup4 .c-phone');
// const validZipCodes = ['92595', '92591', '92592', '92562', '92563', '92584'];

// Utility: ZIP validation
function isZipValid(zip) {
    // if (zip.length !== 5 || !validZipCodes.includes(zip)) {
    //     zip.style.backgroundColor = 'rgba(255, 0, 0, 0.9)';
    // }
    return zip.length === 5 && validZipCodes.includes(zip);
}

//Utility: PHONE validataion
// function isValidPhone() {
// phoneInput.value = phoneInput.value.replace(/\D/g, '')
// }
// phoneInput.addEventListener('input', () => {
//   phoneInput.value = phoneInput.value.replace(/\D/g, '');
// });
// function validatePhoneNumber(phoneNumber) {
// const pattern = /^\d{10}$/;
// const isValid = pattern.test(phoneNumber);
// return isValid;
// }

// Main validation function
function checkAllInputs() {
    let allFilled = true;

    inputs.forEach(input => {
        const value = input.value.trim();

        // if (value.length !==5 || !isZipValid(value)) {input.style.backgroundColor = 'red';}

        // General empty check
        if (value === '') {
            allFilled = false;
        }

        // ZIP-specific validation
    //   input.addEventListener('input', () => {
        // input.style.backgroundColor = 'white';
//         if (input.classList.contains('sch-zip')) {
//             // input.style.backgroundColor = 'white';
//             if (!isZipValid(value)) {
//                 allFilled = false;
//                 // input.style.backgroundColor = 'rgba(255, 0, 0, 0.9)';
//             } else if (isZipValid(value)) {
//             // else if (input.length !== 5) {
//             //     input.style.backgroundColor = 'rgba(255, 0, 0, 0.9)';
//             //     console.log(input);
//             // } else {
//                 input.style.backgroundColor = 'white';
//             // }
//             // input.addEventListener('input', () => {
//             //     if (!isZipValid(value)) { 
//             //         input.style.backgroundColor = 'red';
//             //     }
//             // })
//             console.log('hello background color white');
// }
//         }
    // });
         if (input.classList.contains('sch-zip')) {
            // input.style.backgroundColor = 'rgb(255, 255, 255)';
            // if (value !== '' || value.length === 5 && !validZipCodes.includes(value)) {
            // input.style.backgroundColor = '';
            if (!isZipValid(value)) {
                allFilled = false;
                // if (value = '') {
                //     input.style.backgroundColor = 'rgb(255, 255, 255)';
                // }
                // console.log(value, input.value.length)
                // input.style.backgroundColor = 'rgba(255, 0, 0, 0.9)';
            } else {
            // else if (value === '' || input.length >= 1 || validZipCodes.includes(value)) {
                // input.style.backgroundColor = 'white';
                console.log(input);
            }
         }

         zipInput.addEventListener('input', () => {
            zipInput.value = zipInput.value.replace(/\D/g, '').slice(0, 5);

            const zip = zipInput.value;

            // zipInput.style.backgroundColor = '#ffe6e6';
            zipInput.style.backgroundColor = '';

            if (zip.length === 5) {
                if (!isZipValid(zip)) {
                    // zipInput.style.backgroundColor = '#fff';
                    zipInput.style.backgroundColor = '#ffe6e6';
                }
            }
         })

        //  if (phoneInput) {
        //  phoneInput.addEventListener('input', () => {
        //   // phoneInput.value = phoneInput.value.replace(/^\d{10}$/);
        //   // phoneInput.value = phoneInput.value.replace(/^\d{3}-\d{3}-\d{4}$/);
        //   validatePhoneNumber(phoneInput.value)
        //   });
        // }
        if (input.classList.contains('c-phone')) {
        phoneInput.addEventListener('input', (e) => {
  let digits = e.target.value.replace(/\D/g, '').slice(0, 10);
  const len = digits.length;

  if (len > 6) {
    digits = `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  } else if (len > 3) {
    digits = `(${digits.slice(0,3)}) ${digits.slice(3)}`;
  } else if (len > 0) {
    digits = `(${digits}`;
  }

  e.target.value = digits;
});
        };
    });

    

    // Check calendar selection
    const selectedDate = document.querySelector('.calendar-dates li.highlight');
    if (!selectedDate) {
        allFilled = false;
    }

    // Check time selection
    const timeSelect = document.querySelector('.popup4 .schedule-time');
    if (!timeSelect || timeSelect.value === 'select') {
        allFilled = false;
    }

    // Enable/disable button
    if (allFilled) {
        scheduleFinishBtn.removeAttribute('disabled');
        scheduleFinishBtn.classList.remove('disabled');
    } else {
        scheduleFinishBtn.setAttribute('disabled', true);
        scheduleFinishBtn.classList.add('disabled');
    }
}

// Attach event listeners
inputs.forEach(input => {
    const eventType = input.tagName.toLowerCase() === 'select' ? 'change' : 'input';
    input.addEventListener(eventType, checkAllInputs);
});

// Also listen for ZIP input cleanup
zipInput.addEventListener('input', () => {
    // Remove non-digits & limit to 5
    zipInput.value = zipInput.value.replace(/\D/g, '').slice(0, 5);
    checkAllInputs();
});

// Also call it once on load in case form is pre-filled
checkAllInputs();



const sch_finish = document.querySelector('.schedule_finish');

        sch_finish.disabled = true;
        sch_finish.classList.add('disabled');

//         const input = document.querySelector('.input');
// // const popup = document.querySelector('.popup');
// const scheduleBtn = document.querySelector('.schedule-btn');
// const form = document.querySelector('form');
// const zipForm = document.querySelector('.sch-zip');
// // const error = document.createElement('p');
// // error.classList.add('error');

// // const validZipCodes = ['92595', '92591', '92592', '92562', '92563', '92584'];

// // Disable button by default
// sch_finish.setAttribute('disabled', true);
// sch_finish.classList.add('disabled');

// // scheduleBtn.addEventListener('submit', function(e) {
// //     e.preventDefault();
// // })

// form.addEventListener('submit', function(e) {
//     e.preventDefault();
// });

// zipForm.addEventListener('input', () => {
//   const value = zipForm.value.trim();

//   // Clear previous error
//   error.textContent = '';
//   if (popup.contains(error)) {
//     popup.removeChild(error);
//   }

//   // Don't validate yet if less than 5 digits
//   if (value.length < 5) {
//     sch_finish.setAttribute('disabled', true);
//     sch_finish.classList.add('disabled');
//     return;
//   }

//   // Only proceed when exactly 5 digits are entered
//   if (value.length === 5 && !isNaN(value)) {
//     if (!validZipCodes.includes(value)) {
//       error.textContent = '*This zip code is not eligible';
//       popup.appendChild(error);
//       sch_finish.setAttribute('disabled', true);
//       sch_finish.classList.add('disabled');
//     } else {
//       // ✅ Valid ZIP
//       sch_finish.removeAttribute('disabled');
//       sch_finish.classList.remove('disabled');
//     }
//   }
// });

//test run
// const zipForm = document.querySelector('.sch-zip');
// const thirdSectionForm = document.querySelector('.third-section');
// const scheduleFinishBtn = popup4.querySelector('.schedule_finish');
// console.log(scheduleFinishBtn)
// zipForm.addEventListener('input', () => {
//     const value = zipForm.value.trim();
//       // Clear previous error
//   error.textContent = '';
//   if (thirdSectionForm.contains(error)) {
//     thirdSectionForm.removeChild(error);
//   }

//   // Don't validate yet if less than 5 digits
//   if (value.length < 5) {
//     sch_finish.setAttribute('disabled', true);
//     sch_finish.classList.add('disabled');
//     return;
//   }

//   // Only proceed when exactly 5 digits are entered
//   if (value.length === 5 && !isNaN(value)) {
//     if (!validZipCodes.includes(value)) {
//       error.textContent = '*This zip code is not eligible';
//       thirdSectionForm.appendChild(error);
//       sch_finish.setAttribute('disabled', true);
//       sch_finish.classList.add('disabled');
//     } else {
//       // ✅ Valid ZIP
//       sch_finish.removeAttribute('disabled');
//       sch_finish.classList.remove('disabled');
//     }
//   }
// });

// sch_finish.addEventListener('input', () => {
//     let value = sch_finish.value.replace(/\D/g, '').slice(0, 5);
//     sch_finish.value = value;

//     // Clear any existing errors
//     // error.textContent = '';
//     // if (thirdSectionForm.contains(error)) {
//     //     thirdSectionForm.removeChild(error);
//     // }

//     // Show error if 5 digits but not valid
//     // if (value.length === 5 && !validZipCodes.includes(value)) {
//     //     error.textContent = '*This zip code is not eligible';
//     //     thirdSectionForm.appendChild(error);
//     // }

//     // Always recheck full form
//     checkAllInputs();
// });
        //RECENT ATTEMPT AT ENABLING BUTTON CORRECTLY//

//     const inputs = document.querySelectorAll('.popup4 select, .popup4 input');
// //     const zipForm = document.querySelector('.sch-zip');
// //     inputs.forEach((input, i) => {
// //         console.log(`Input ${i}:`, input.className, input.value);
// //     })
// // //         console.log(inputs);
// // //     // [brand, model, textArea].forEach(input => {

//             inputs.forEach(input => {
//                 const eventType = input.tagName.toLowerCase() === 'select' ? 'change': 'input';
//                 input.addEventListener(eventType, checkAllInputs);
//             });

//             function isZipValid() {
//                 // const zip = sch_finish.value.trim();
//                 const zip = zipForm.value.trim();
//                 // console.log(zip);
//                 // checkAllInputs(zip)
//                 return zip.length === 5 && validZipCodes.includes(zip);
//             }
            

//             function checkAllInputs () {
//                 // console.log('Hello');
//                 // console.log(zip);
//                 // const pop4Inputs = document.querySelectorAll('.popup4 li.inactive, .popup4 option, .popup4 input');
//                 // const popinputs = popup4.querySelectorAll('.popup4 input');
//         let allFilled = true;
//         inputs.forEach(input => {
//             if (input.value.trim() === '') {
//                 allFilled = false;
//             }
//         });

//         if (input.classList.contains('sch_zip')) {
//             console.log(input);
//             // if (input.length !== 5) {
//             //     allFilled = false;
//             // }
//             if (!isZipValid()) {
//                 allFilled = false;
//             }
//         }

//         // if (input.classList.contains('zip')) {

//         // }
//           // Final decision: only enable if all fields filled + ZIP valid
//     // if (allFilled && isZipValid()) {
//     //     sch_finish.removeAttribute('disabled');
//     //     sch_finish.classList.remove('disabled');
//     // } else {
//     //     sch_finish.setAttribute('disabled', true);
//     //     sch_finish.classList.add('disabled');
//     // }
// // }

//         const calendarSelection = document.querySelector('.calendar-dates li.highlight');
//     if (!calendarSelection) {
//         allFilled = false;
//     }
//         const timeSelection = document.querySelector('.schedule-time');
//         // console.log(timeSelection.value);
//         if (!timeSelection || timeSelection.value === 'select') {
//             // console.log(timeSelection);
//             allFilled = false;
//         } 
//         // else if (timeSelection) {
//         //     allFilled = true;
//         // }
//         // if (sch_finish) sch_finish.disabled = !allFilled;
//         sch_finish.disabled = !allFilled;
//         if (sch_finish && allFilled) {
//             sch_finish.classList.remove('disabled');
//             sch_finish.disabled = false;
//         } else {
//             sch_finish.classList.add('disabled');
//             sch_finish.disabled = true;
//         } 
//     }

    // checkAllInputs();

// function checkAllInputs() {
//     let allFilled = true;

//     // Validate all form inputs
//     inputs.forEach(input => {
//         const value = input.value.trim();

//         // If any input is empty, mark form as incomplete
//         if (value === '') {
//             allFilled = false;
//         }

//         // If this is the ZIP input, make sure it's exactly 5 digits
//         if (input.classList.contains('sch-zip')) {
//             if (value.length !== 5 || isNaN(value)) {
//             // if (!isZipValid()) {
//                 allFilled = false;
//                 console.log(allFilled)
//             }
//             // isZipValid();
//         }
//     });

//     // Check if calendar date is selected
//     const calendarSelection = document.querySelector('.calendar-dates li.highlight');
//     if (!calendarSelection) {
//         allFilled = false;
//     }

//     // Check if time is selected (not default "select")
//     const timeSelection = document.querySelector('.schedule-time');
//     if (!timeSelection || timeSelection.value === 'select') {
//         allFilled = false;
//     }

//     // Final ZIP code check
//     if (!isZipValid()) {
//         allFilled = false;
//     }

//     // Enable or disable the button
//     if (allFilled) {
//         sch_finish.removeAttribute('disabled');
//         sch_finish.classList.remove('disabled');
//     } else {
//         sch_finish.setAttribute('disabled', true);
//         sch_finish.classList.add('disabled');
//     }
// }
// checkPop4Inputs()

//REVISED CHECK INPUTS FUNCTION 9/29/2025
// const popup4 = document.querySelector('.popup4');
// const inputs = popup4.querySelectorAll('input, select');
// const zipForm = popup4.querySelector('.sch-zip');
// const sch_finish = popup4.querySelector('.schedule_finish');

// // ✅ Replace with your real ZIP list
// // const validZipCodes = ['90210', '10001', '30303'];

// function isZipValid() {
//   const zip = zipForm.value.trim();
//   return /^\d{5}$/.test(zip) && validZipCodes.includes(zip);
// }

// // Prevent letters and limit to 5 digits
// zipForm.addEventListener('input', () => {
//   zipForm.value = zipForm.value.replace(/\D/g, '').slice(0, 5);
//   checkAllInputs();
// });

// // Run check on any input change
// inputs.forEach(input => {
//   const eventType = input.tagName.toLowerCase() === 'select' ? 'change' : 'input';
//   input.addEventListener(eventType, checkAllInputs);
// });

// function checkAllInputs() {
//   let allFilled = true;

//   inputs.forEach(input => {
//     const value = input.value.trim();

//     if (value === '') {
//       allFilled = false;
//     }

//     if (input.classList.contains('sch-zip') && !isZipValid()) {
//       allFilled = false;
//     }
//   });

//   const calendarSelection = popup4.querySelector('.calendar-dates li.highlight');
//   if (!calendarSelection) {
//     allFilled = false;
//   }

//   const timeSelection = popup4.querySelector('.schedule-time');
//   if (!timeSelection || timeSelection.value === 'select') {
//     allFilled = false;
//   }

//   // Final toggle
//   if (allFilled) {
//     sch_finish.removeAttribute('disabled');
//     sch_finish.classList.remove('disabled');
//   } else {
//     sch_finish.setAttribute('disabled', true);
//     sch_finish.classList.add('disabled');
//   }

//   // Debug
//   console.log('ZIP:', zipForm.value, 'ZIP Valid:', isZipValid());
//   console.log('All filled:', allFilled);
// }


const li = popup4.querySelectorAll('.popup4 li');
console.log(li[3].innerText);

pop3_btn.disabled = true;
const inputElm = popup3.getElementsByTagName('input');
console.log(inputElm);


/* schedule the day section */
const sch_btn = document.querySelectorAll('.sch-btn');
// const btn_name = document.querySelectorAll(`.${btn.value}-name`)

let schCount = 0; 
sch_btn.forEach((btn) => {
    btn.addEventListener('click', function(e) {
        let scheduled = e.currentTarget;
        console.log(scheduled);
        console.log(btn.value);
        // btn.style.color = 'white';
        
        sch_btn.forEach(btn => btn !== scheduled && btn.classList.remove('check'))
        scheduled.classList.toggle('check');
        // if (scheduled.classList.contains('check')) {
        //     btn.style.color = 'rgb(255, 255, 255)';
        // } else if (!scheduled.classList.contains('check')) {
        //     btn.style.color = 'rgb(63, 161, 168)';
        // }
        
        
    })
})




/* popup 5 */
const popup5 = document.querySelector('.popup5');
// const sch_finish = document.querySelector('.schedule_finish');
const inputValueF = document.querySelector('.first_name');
const inputValueL = document.querySelector('.last_name');
const inputValueA = document.querySelector('.address');
const inputValueC = document.querySelector('.city');
const inputValueS = document.querySelector('.state');
const inputValueZ = document.querySelector('.sch-zip');
const inputValueP = document.querySelector('.c-phone');
const inputValueE = document.querySelector('.email');
// const inputValueF = document.querySelector('.first_name');
const confirmF = document.querySelector('.confirm_first');
const confirmL = document.querySelector('.confirm_last');
const confirmA = document.querySelector('.confirm_address');
const confirmC = document.querySelector('.confirm_city');
const confirmS = document.querySelector('.confirm_state');
const confirmZ = document.querySelector('.confirm_zip');
const appContainer = document.querySelector('.appliance_type_container');
const confirmT = document.querySelector('.confirm_type');
// const confirmD = document.querySelector('.confirm_date');
const confirmTi = document.querySelector('.confirm_time');
const confirmP = document.querySelector('.confirm_phone');
const confirmE = document.querySelector('.confirm_email');


//INPUT ELEMENT LOGIC (123) 456-7891 Courtesy CHATGPT
document.getElementById('phone').addEventListener('input', function(e) {
    let input = e.target.value.replace(/\D/g, ''); //removes non-numeric characters
    if (input.length > 0) {
        input = '(' + input;
    }
    if (input.length > 4) {
        input = input.slice(0, 4) + ') ' + input.slice(4);
    }
    if (input.length > 9) {
        input = input.slice(0, 9) + '-' + input.slice(9);
    }
    if (input.length > 14) {
        input = input.slice(0, 14); //limit total characters
    }
    e.target.value = input;
});

// console.log(inputValue.value);
// const popup_close = document.querySelector('.popup5-close');
/* CALENDAR LOGIC */
let date = new Date();
let year = date.getFullYear();
let month = date.getMonth();

const day = document.querySelector(".calendar-dates");
const currdate = document.querySelector(".calendar-current-date");
const prenexIcons = document.querySelectorAll(".calendar-navigation span");

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let clickedDay = null;
let selectedDayElement = null;
let formattedDate = null;

const manipulate = () => {
  let dayone = new Date(year, month, 1).getDay();
  let lastdate = new Date(year, month + 1, 0).getDate();
  let dayend = new Date(year, month, lastdate).getDay();
  let monthlastdate = new Date(year, month, 0).getDate();

  let lit = "";

  for (let i = dayone; i > 0; i--) {
    lit += `<li class="inactive">${monthlastdate - i + 1}</li>`;
  }

  
  for (let i = 1; i <= lastdate; i++) {
    const thisDate = new Date(year, month, i);
    const today = new Date();
    today.setHours(0, 0, 0, 0); //ignore time

    const minDate = new Date();
    minDate.setDate(today.getDate()); // start from tomorrow

    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 14); // end 14 days from now

    const isWeekend = thisDate.getDay() === 0 || thisDate.getDay() === 6; //Saturday or Sunday(0)

    const isOutOfRange = thisDate < minDate || thisDate > maxDate;

    // let isInactive = thisDate < today || thisDate > maxDate ? "inactive": "";
    let isInactive = isWeekend || isOutOfRange ? "inactive": "";

    let isToday = (i === date.getDate()
      && month === new Date().getMonth()
      && year === new Date().getFullYear()) ? "active" : "";

    let highlightClass = (clickedDay === i) ? "highlight" : "";

    lit += `<li class="${isToday} ${highlightClass} ${isInactive}" data-day="${i}">${i}</li>`;
  }


  for (let i = dayend; i < 6; i++) {
    lit += `<li class="inactive">${i - dayend + 1}</li>`;
  }

  currdate.innerText = `${months[month]} ${year}`;
  day.innerHTML = lit;

  addClickListenersToDays();
};


function addClickListenersToDays() {
  const allDays = day.querySelectorAll('li:not(.inactive)');
  allDays.forEach(li => {
    li.addEventListener('click', () => {
    //   if (selectedDayElement) {
    //     selectedDayElement.classList.remove('highlight');
    //     checkAllInputs();
    //   }

    const oldSelected = document.querySelector('.calendar-dates li.highlight');
    if (oldSelected) oldSelected.classList.remove('highlight'); 

      li.classList.add('highlight');
    //   selectedDayElement = li;

      clickedDay = parseInt(li.getAttribute('data-day'));

      console.log('Clicked day:', clickedDay);

      const selectedDate = new Date(year, month, clickedDay);

      const options = {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'};
      formattedDate = selectedDate.toLocaleDateString(undefined, options)

     // Clear any existing appointment date containers
      const existingContainers = document.querySelectorAll('.Appointment_date_container');
      existingContainers.forEach(container => container.remove());
    //   const current_date = document.querySelector('.calendar-current-date').innerText;
    //   console.log(current_date);
      const newdiv = document.createElement('div');
      const title = document.createElement('p');
      const day = document.createElement('span');
      const date = document.createElement('span');
      day.classList.add('day_month');
      day.innerHTML = clickedDay;
    //   date.innerText = current_date;
      date.innerText = formattedDate;
      title.classList.add('date_title');
      title.innerText = 'Appointment Date';

    //   newdiv.append(title);
      newdiv.classList.add('Appointment_date_container');
      newdiv.append(title, date, confirmTi);
    //   newdiv.innerHTML = clickedDay;
    //   appContainer.append(newdiv, title, day, date);
    appContainer.append(newdiv);
    //   popup5.append(newdiv);
    checkAllInputs();
    });
  });
}

manipulate();

prenexIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    month = icon.id === "calendar-prev" ? month - 1 : month + 1;

    if (month < 0 || month > 11) {
      date = new Date(year, month, new Date().getDate());
      year = date.getFullYear();
      month = date.getMonth();
    } else {
      date = new Date();
    }

    clickedDay = null;
    selectedDayElement = null;

    manipulate();
  });
});

//Function to remove old appliance cards
function removeAppliances() {
    const allAppliances = appContainer.querySelectorAll('.confirm_appliance_info');
    allAppliances.forEach(appliance => appliance.remove());
}

//new function to transfer values to popup5 from popup4
function transferValuesToPopup5() {
  document.querySelector('.fname').textContent = document.querySelector('.first_name').value;
  document.querySelector('.lname').textContent = document.querySelector('.last_name').value;
  document.querySelector('.confirm_address').textContent = document.querySelector('.address').value;
  document.querySelector('.confirm_city').textContent = document.querySelector('.city').value;
  document.querySelector('.confirm_state').textContent = document.querySelector('.state').value;
  document.querySelector('.confirm_zip').textContent = document.querySelector('.sch-zip').value;
  document.querySelector('.confirm_phone').textContent = document.querySelector('.c-phone').value;
  document.querySelector('.confirm_email').textContent = document.querySelector('.email').value;

  // Optional: Also set date and time values
//   document.querySelector('.confirm_date').textContent = "Scheduled for: " + getSelectedDate(); // function you define
//   document.querySelector('.confirm_time').textContent = document.querySelector('#schedule-time').value;
}
const nameInputs = document.querySelectorAll('.first_name, .last_name, .city, .state');

nameInputs.forEach(input => {
  input.addEventListener('input', () => {
    // Only allow letters, accented letters, spaces, apostrophes, and hyphens
    input.value = input.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, '');
  });
});

// console.log(clickedDay);
sch_finish.addEventListener('click', function() {
    popup5.classList.add('showPopup');
    popup4.classList.remove('showPopup');
    // appContainer.innerHTML = ''; // clear old appliance cards
    transferValuesToPopup5();
    console.log('Clicked day: ', clickedDay);
    // confirmD.innerText = formattedDate;
    // console.log(confirmD);

var e = document.getElementById("schedule-time");
var strUser = e.options[e.selectedIndex].value;
console.log(strUser);
const time_span = document.createElement('span');
console.log(time_span);
// time_span.innerText = 'Appointment Time';
time_span.innerText = 'Time';
time_span.classList.add('app_time');
confirmTi.append(time_span);
// confirmTi.innerText = 'Appointment Time: ' + strUser;
confirmTi.innerText = 'Time: ' + strUser;

    //New code for looping through appliance elements
    const imgElem = popup3.querySelectorAll('.popup3-icon');
    // const imgElem = popup3.querySelectorAll(`${h}-svgrepo-com.svg`)
    const descElem = popup3.querySelectorAll('.description');
    const brandElem = popup3.querySelectorAll('.brand');
    const modelElem = popup3.querySelectorAll('.model');
    const issueElem = popup3.querySelectorAll('textArea');

    console.log(imgElem[0]);
    removeAppliances();

    document.querySelector('.hidden_fname').value = document.querySelector('.fname').textContent;
  document.querySelector('.hidden_lname').value = document.querySelector('.lname').textContent;
  document.querySelector('.hidden_address').value = document.querySelector('.confirm_address').textContent;
  document.querySelector('.hidden_city').value = document.querySelector('.confirm_city').textContent;
  document.querySelector('.hidden_state').value = document.querySelector('.confirm_state').textContent;
  document.querySelector('.hidden_zip').value = document.querySelector('.confirm_zip').textContent;
  document.querySelector('.hidden_phone').value = document.querySelector('.confirm_phone').textContent;
  document.querySelector('.hidden_email').value = document.querySelector('.confirm_email').textContent;
//   document.querySelector('.hidden_date').value = document.querySelector('.confirm_date').textContent.replace("Scheduled for: ", "");
  document.querySelector('.hidden_time').value = document.querySelector('.confirm_time').textContent;

//   document.querySelector('.hidden_appliance_type').value = document.querySelector('.confirm_description').textContent;
//   document.querySelector('.hidden_appliance_brand').value = document.querySelector('.confirm_brand').textContent;
//   document.querySelector('.hidden_model_number').value = document.querySelector('.model_sku').textContent;
//   document.querySelector('.hidden_appliance_issue').value = document.querySelector('.text_area').textContent;

    brandElem.forEach((brandInput, index) => {

        const desc = document.createElement('p');
        const desc_span = document.createElement('span');
        const title_desc = document.createElement('span');
        title_desc.classList.add('title-desc');
        // const input1 = document.createElement('input');
        // input1.setAttribute('type', 'hidden');
        desc_span.classList.add('desc-name');
        // desc_span.innerText = 'Type: ';
        // desc.innerText = 'Type: ';
        title_desc.innerText = 'Type: ';
        desc_span.append(document.createTextNode(`${descElem[index].innerText}`))
        desc.append(title_desc, desc_span);
        // desc.append(document.createTextNode(`${descElem[index].innerText}`))
        // input1.value = `${descElem[index].innerText}`;
        desc.classList.add('confirm_description');

         const brandName = document.createElement('p');
         const brand_span = document.createElement('span');
         const title_brand = document.createElement('span');
        title_brand.classList.add('title-brand');

         brand_span.classList.add('brand-name');
        //  brand_span.innerText = 'Brand: ';
        title_brand.innerText = 'Brand: ';
        brand_span.append(document.createTextNode(`${brandInput.value}`))
         brandName.append(title_brand, brand_span);
        //  brandName.append(document.createTextNode(`${brandInput.value}`))
         console.log(brandName);
         brandName.classList.add('confirm_brand');


        const savedImg = document.createElement('img');
        savedImg.classList.add('confirm_image');
        const src = imgElem[index].getAttribute('src');
        const filename = src.split('/').pop();
        savedImg.src = `images/${filename}`
        console.log(filename);


        const model_sku = document.createElement('p');
        const model_span = document.createElement('span');
        const title_model = document.createElement('span');
        title_model.classList.add('title-model');
        title_model.innerText = 'Model# ';

        model_span.classList.add('model-name');
        // model_span.innerText = 'Model# ';
        model_span.append(document.createTextNode(`${modelElem[index].value}`));
        model_sku.append(title_model, model_span);
        model_sku.classList.add('model_sku');
        // model_sku.append(document.createTextNode(`${modelElem[index].value}`));

        const text_area = document.createElement('p');
        const text_span = document.createElement('span');
        text_span.classList.add('issue-name');
        // text_span.innerText = 'Issue: ';

        const title_issue = document.createElement('span');
        title_issue.classList.add('title-issue');
        title_issue.innerText = 'Issue: ';

        text_span.append(document.createTextNode(`${issueElem[index].value}`))
        text_area.append(title_issue, text_span);
        text_area.classList.add('text_area');
        // text_area.append(document.createTextNode(`${issueElem[index].value}`))

        const confirm_div = document.createElement('div');
        confirm_div.classList.add('confirm_appliance_info');
        confirm_div.append(savedImg, desc, brandName, model_sku, text_area);

        appContainer.append(confirm_div);
    })

    //  document.querySelector('.hidden_appliance_type').value = document.querySelector('.confirm_description').textContent;
    document.querySelector('.hidden_appliance_type').value = document.querySelector('.desc-name').textContent.trim().charAt(0).toUpperCase() + document.querySelector('.desc-name').textContent.slice(1) ;
    //  document.querySelector('.hidden_appliance_brand').value = document.querySelector('.confirm_brand').textContent;
    document.querySelector('.hidden_appliance_brand').value = document.querySelector('.brand-name').textContent.trim().charAt(0).toUpperCase();
    //  document.querySelector('.hidden_model_number').value = document.querySelector('.model_sku').textContent;
    document.querySelector('.hidden_model_number').value = document.querySelector('.model-name').textContent.trim().charAt(0).toUpperCase();
    //  document.querySelector('.hidden_appliance_issue').value = document.querySelector('.text_area').textContent;
     document.querySelector('.hidden_appliance_issue').value = document.querySelector('.issue-name').textContent.trim().charAt(0).toUpperCase();

     //Loop through all appliances selected and append to emailjs template
     const applianceInfoBlocks = Array.from(document.querySelectorAll('.confirm_appliance_info')).map((block, i) => {
  const type = block.querySelector('.desc-name')?.textContent.trim() || '';
  const brand = block.querySelector('.brand-name')?.textContent.trim() || '';
  const model = block.querySelector('.model-name')?.textContent.trim() || '';
  const issue = block.querySelector('.issue-name')?.textContent.trim() || '';

  return `Appliance ${i + 1}:
Type: ${type}
Brand: ${brand}
Model: ${model}
Issue: ${issue}`;
});

// Join appliances with spacing between them
const applianceSummary = applianceInfoBlocks.join('\n\n');

// Put the full summary in the hidden input
document.querySelector('.hidden_appliance_type').value = applianceSummary;

    // emailjs.init(options);
    emailjs.init('8LCHn5vK0wzHAkYOP');
    const pop5_btn = document.querySelector('.pop5_btn');
    const popup6 = document.querySelector('.popup6');
    const popup5Close = document.querySelector('.popup5-close');
    pop5_btn.addEventListener('click', function(e) {
        popup5.classList.remove('showPopup');
        popup6.classList.add('showPopup');


        e.preventDefault();
        // const form = document.querySelector('#emailjs-form');
        // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', document.querySelector('#emailjs-form'))
        // emailjs.sendForm('contact_service', 'template_cir9crs', document.querySelector('#emailjs-form'))
        emailjs.sendForm('contact_service', 'template_ewnel37', document.querySelector('#emailjs-form'))
        .then((response) => {
            console.log('Success', response.status, response.text);
            // alert('Your Appointment has been scheduled');
        }, function(error) {
            console.log('failed', error);
            // alert('Oops! Something went wrong');
        });
        
    // )
        // const desc_name = document.querySelector('.desc-name');
        // desc_name.innerText = '';
        // const confirm_remove = document.querySelector('.confirm_appliance_info')
        // appContainer.remove(confirm_remove);
    });


//     const scheduleTimeSelect = document.getElementById('schedule-time');
// const scheduleButton = document.querySelector('.schedule_finish');

// scheduleTimeSelect.addEventListener('change', function () {
//     // Enable the button only if a valid time is selected
//     if (this.value !== "select") {
//         scheduleButton.disabled = false;
//     } else {
//         scheduleButton.disabled = true;
//     }
// });

    /* Popup 5 close out button */
    popup5Close.addEventListener('click', function() {
        popup5.classList.remove('showPopup');
        popupOverlay.style.display = 'none';
        // body.classList.remove('body');
        const pop1_form = popup.querySelector('form');
        pop1_form.reset();

        

          highlightRemoval.forEach((c) => {
        c.classList.remove('checked');
    })
    document.querySelectorAll('.popup3 .appliance-container > div').forEach((component) => {
        component.remove();
    })
    // popup3.remove(appliance_div);
    // document.querySelector('.appliance-container').remove();

    selectedComponents.clear();

    const counterDiv = document.querySelector('.counterDiv');
    if (counterDiv) {
        counterDiv.classList.remove('showCounter');
    }
    // nextBtn.disabled = true;

//Removing/reset selected day on calendar
// const removeClicked = document.querySelector('.highlight');
// removeClicked.classList.remove('highlight');
// console.log('Highligh class removed', removeClicked);


//Resetting select option dropdown
// const scheduleButton = document.querySelector('.sch_finish');
const scheduleButton = document.querySelector('.schedule_finish');
const resetOption = document.getElementById('schedule-time');
resetOption.selectedIndex = 0;
scheduleButton.disabled = true;
if (resetOption.selectedIndex = 0) {
    console.log('Selected index set back to 0', resetOption);
}
// sch_finish.disabled = !allFilled;
// const scheduleTimeSelect = document.getElementById('schedule-time');
// const scheduleButton = document.querySelector('.schedule_finish');

// scheduleTimeSelect.addEventListener('change', function () {
//     // Enable the button only if a valid time is selected
//     if (this.value !== "select") {
//         scheduleButton.disabled = false;
//     } else {
//         scheduleButton.disabled = true;
//     }
// });






//Removing Popup4 input elements
const clearForm = document.querySelector('.info-form');
clearForm.reset();

    // Removing previous appliance img/info
    // const descn = document.querySelector('.desc-name');
    const removeImg = document.querySelector('.confirm_image');
    const descn = document.querySelector('.confirm_description');
    const brandn = document.querySelector('.confirm_brand');
    const models = document.querySelector('.model_sku');
    // const texta = document.querySelector('.issue-name');
    const texta = document.querySelector('.text_area');

    removeImg.remove();
    descn.innerText = '';
    brandn.innerText = '';
    models.innerText = '';
    texta.innerText = '';

    // sch_finish.disabled = !allFilled;
    checkAllInputs();
    console.log('Reset Complete');
})

    
    const schedule_btn = document.querySelectorAll('.sch-btn');
    // console.log(schedule_btn.innerText);
    //  confirmD.innerHTML = '';
        // confirmTi.innerHTML = '';
    schedule_btn.forEach((btn) => {
        // btn.addEventListener('click', function(e) {
        //     let button = e.currentTarget;
        //     if (button.classList.contains('check')) {
        //         console.log(button);
        //     }
        // })
       
        if (btn.classList.contains('check')) {
            console.log('BTN: is Checked')
            console.log(btn.value);
            // confirmD.innerText = 'Scheduled for: ' + btn.value;
            const app_span = document.createElement('span');
            app_span.innerText = 'Appointment Date: ';
            app_span.classList.add('app_date');
            // app_span.append(document.createTextNode('Appointment time') + btn.value);
            confirmD.append(app_span);
            confirmD.append(document.createTextNode(btn.value))
            // confirmD.innerText = 'Appointment Date: ' + btn.value;
        }
        var e = document.getElementById("schedule-time");
var strUser = e.options[e.selectedIndex].value;
console.log(strUser);
const time_span = document.createElement('span');
console.log(time_span);
// time_span.innerText = 'Appointment Time';
time_span.innerText = 'Time';
time_span.classList.add('app_time');
// confirmTi.append(time_span);
// confirmTi.innerText = 'Appointment Time: ' + strUser;
confirmTi.innerText = 'Time: ' + strUser;
// confirmTi.append(document.createTextNode(strUser));
        // let btn = e.currentTarget;
        // console.log(btn);
        // console.log(btn.value);
    })
    // console.log(inputValue.value);

})

/* Popup5 */
// const popup5 = document.querySelector('.popup5');
/* popup close btn */
// const popup_close = document.querySelector('.popup5-close');
// popup_close.addEventListener('click', function() {
//     popup5.classList.remove('showPopup');
// })

/* popup 6 div closing button */
const popup6 = document.querySelector('.popup6');
const btn_finish = document.querySelector('.finish_btn');
btn_finish.addEventListener('click', function() {
    popup6.classList.remove('showPopup');
    popupOverlay.style.display = 'none';
    // body.classList.remove('body');
    const pop1_form = popup.querySelector('form');
    pop1_form.reset();
    appContainer.innerHTML = '';
    // popup modal 1 form submit button
    const sch_btn = document.querySelector('.schedule-btn');
    sch_btn.setAttribute('disabled', true);
    sch_btn.classList.add('disabled');

    //popup modal 2 form submit button
    const pop2_btn = document.querySelector('.pop2_btn');
    pop2_btn.setAttribute('disabled', true);
    pop2_btn.classList.add('disabled');

    //popup modal 3 form submit button
    const pop3_btn = document.querySelector('.pop3_btn');
    pop3_btn.setAttribute('disabled', true);
    pop3_btn.classList.add('disabled');

    const pop4_btn = document.querySelector('.schedule_finish');
    pop4_btn.setAttribute('disabled', true);
    pop4_btn.classList.add('disabled');

    const removeDates = popup4.querySelector('.calendar-dates li.highlight');
    console.log(removeDates);
    removeDates.classList.remove('highlight');
    // const highlightRemoval = document.querySelector();
     highlightRemoval.forEach((c) => {
        c.classList.remove('checked');
        // c.classList.remove('highlight');
    })
    document.querySelectorAll('.popup5 confirm_appliance_info > div').forEach(component => {
        component.remove();
    })

    document.querySelectorAll('.popup3 .appliance-container > div').forEach((component) => {
        component.remove();
    })
    // popup3.remove(appliance_div);
    // document.querySelector('.appliance-container').remove();

    selectedComponents.clear();

    const counterDiv = document.querySelector('.counterDiv');
    if (counterDiv) {
        counterDiv.classList.remove('showCounter');
    }
    const clearForm = document.querySelector('.info-form');
clearForm.reset();
    const scheduleButton = document.querySelector('.schedule_finish');
const resetOption = document.getElementById('schedule-time');
resetOption.selectedIndex = 0;
scheduleButton.disabled = true;
if (resetOption.selectedIndex = 0) {
    console.log('Selected index set back to 0', resetOption);
}
const removeImg = document.querySelector('.confirm_image');
    const descn = document.querySelector('.confirm_description');
    const brandn = document.querySelector('.confirm_brand');
    const models = document.querySelector('.model_sku');
    // const texta = document.querySelector('.issue-name');
    const texta = document.querySelector('.text_area');

    removeImg.remove();
    descn.innerText = '';
    brandn.innerText = '';
    models.innerText = '';
    texta.innerText = '';

// const confirm_div = document.querySelector('.confirm_appliance_info');
// appContainer.remove(confirm_div);

    // sch_finish.disabled = !allFilled;
    checkAllInputs();
    console.log('Reset Complete');
});

// /* CALENDAR LOGIC */
// let date = new Date();
// let year = date.getFullYear();
// let month = date.getMonth();

// const day = document.querySelector(".calendar-dates");
// const currdate = document.querySelector(".calendar-current-date");
// const prenexIcons = document.querySelectorAll(".calendar-navigation span");

// const months = [
//   "January", "February", "March", "April", "May", "June",
//   "July", "August", "September", "October", "November", "December"
// ];

// let clickedDay = null;
// let selectedDayElement = null;

// const manipulate = () => {
//   let dayone = new Date(year, month, 1).getDay();
//   let lastdate = new Date(year, month + 1, 0).getDate();
//   let dayend = new Date(year, month, lastdate).getDay();
//   let monthlastdate = new Date(year, month, 0).getDate();

//   let lit = "";

//   for (let i = dayone; i > 0; i--) {
//     lit += `<li class="inactive">${monthlastdate - i + 1}</li>`;
//   }

  
//   for (let i = 1; i <= lastdate; i++) {
//     let isToday = (i === date.getDate()
//       && month === new Date().getMonth()
//       && year === new Date().getFullYear()) ? "active" : "";

//     let highlightClass = (clickedDay === i) ? "highlight" : "";

//     lit += `<li class="${isToday} ${highlightClass}" data-day="${i}">${i}</li>`;
//   }


//   for (let i = dayend; i < 6; i++) {
//     lit += `<li class="inactive">${i - dayend + 1}</li>`;
//   }

//   currdate.innerText = `${months[month]} ${year}`;
//   day.innerHTML = lit;

//   addClickListenersToDays();
// };


// function addClickListenersToDays() {
//   const allDays = day.querySelectorAll('li:not(.inactive)');
//   allDays.forEach(li => {
//     li.addEventListener('click', () => {
//       if (selectedDayElement) {
//         selectedDayElement.classList.remove('highlight');
//       }

//       li.classList.add('highlight');
//       selectedDayElement = li;

//       clickedDay = parseInt(li.getAttribute('data-day'));

//       console.log('Clicked day:', clickedDay);
//     });
//   });
// }

// manipulate();

// prenexIcons.forEach(icon => {
//   icon.addEventListener("click", () => {
//     month = icon.id === "calendar-prev" ? month - 1 : month + 1;

//     if (month < 0 || month > 11) {
//       date = new Date(year, month, new Date().getDate());
//       year = date.getFullYear();
//       month = date.getMonth();
//     } else {
//       date = new Date();
//     }

//     clickedDay = null;
//     selectedDayElement = null;

//     manipulate();
//   });
// });

// function initializePopupEvents() {
//   // Slight delay to ensure popup HTML is rendered
//   setTimeout(() => {
//     const scheduleButtons = document.querySelectorAll('.schedule-btn');
//     scheduleButtons.forEach(button => {
//       button.addEventListener('click', () => {
//         const popup = document.querySelector('.popup');
//         if (popup) {
//           popup.style.display = 'block';
//         }
//       });
//     });

//     const popupClose = document.querySelector(".popup-close");
//     if (popupClose) {
//       popupClose.addEventListener("click", () => {
//         const popup = document.querySelector(".popup");
//         if (popup) {
//           popup.style.display = "none";
//         }
//       });
//     }

//     const popup2Close = document.querySelector(".popup2-close");
//     if (popup2Close) {
//       popup2Close.addEventListener("click", () => {
//         const popup2 = document.querySelector(".popup2");
//         if (popup2) {
//           popup2.style.display = "none";
//         }
//       });
//     }
//   }, 100); // Delay to allow HTML injection
// }
// console.log("Initializing popup events...");
// console.log("Schedule buttons:", document.querySelectorAll('.schedule-btn'));
// console.log("Popup close:", document.querySelector('.popup-close'));
// console.log("Popup2 close:", document.querySelector('.popup2-close'));

//UNCOMMENT THIS CODE BELOW TO ENABLE SCHEDULE BUTTON
function initializePopupEvents() {
  // Open popup
  const scheduleButtons = document.querySelectorAll('.schedule-launch-btn');
  if (scheduleButtons.length === 0) {
    console.warn("No .schedule-btn found when initializing popup events.");
  }

  scheduleButtons.forEach(button => {
    button.addEventListener('click', () => {
      const popup = document.querySelector('.popup');
      if (popup) {
        popup.classList.add('showPopup');
        pop_overlay.style.display = 'block';
        console.log("Popup opened:", popup);
      } else if (popup2) {
        popup2.classList.add('showPopup');
        console.warn("No .popup element found.");
        // pop_overlay.style.display = 'none';
      }
    });
  });

  // Close popup 1
  const popupClose = document.querySelector(".popup-close");
  const scheduleBtn = document.querySelector('.schedule-btn');
  if (popupClose) {
    popupClose.addEventListener("click", () => {
      const popup = document.querySelector(".popup");
      if (popup) {
        popup.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        checkAllInputs();
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
        // document.body.classList.remove('body');
      }
    });
  } else {
    console.warn("No .popup-close button found.");
  }

  // Close popup 2
  const popup2Close = document.querySelector(".popup2-close");
  if (popup2Close) {
    popup2Close.addEventListener("click", () => {
      const popup2 = document.querySelector(".popup2");
      if (popup2) {
        popup2.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        
        checkAllInputs();
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
      }
    });
  } else {
    console.warn("No .popup2-close button found.");
  }

  // Close popup 3
  const popup3Close = document.querySelector(".popup3-close");
  if (popup3Close) {
    popup3Close.addEventListener("click", () => {
      const popup3 = document.querySelector(".popup3");
      if (popup3) {
        popup3.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        checkAllInputs();
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
      }
    });
  } else {
    console.warn("No .popup3-close button found.");
  }

  // Close popup 4
  const popup4Close = document.querySelector(".popup4-close");
  if (popup4Close) {
    popup4Close.addEventListener("click", () => {
      const popup4 = document.querySelector(".popup4");
      if (popup4) {
        popup4.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        checkAllInputs();
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
      }
    });
  } else {
    console.warn("No .popup4-close button found.");
  }

  // Close popup 5
  const popup5Close = document.querySelector(".popup5-close");
  if (popup5Close) {
    popup5Close.addEventListener("click", () => {
      const popup5 = document.querySelector(".popup5");
      if (popup5) {
        popup5.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
      }
    });
  } else {
    console.warn("No .popup5-close button found.");
  }

  //Close popup 6
  const popup6Close = document.querySelector(".finish_btn");
  if (popup6Close) {
    popup6Close.addEventListener("click", () => {
      const popup6 = document.querySelector(".popup6");
      if (popup6) {
        popup6.classList.remove("showPopup");
        pop_overlay.style.display = 'none';
        checkAllInputs();
        scheduleBtn.setAttribute('disabled', true);
        scheduleBtn.classList.add('disabled');
      }
    });
  } else {
    console.warn("No .popup6-close button found.");
  }
}

//UNCOMMENT THIS CODE ABOVE TO ENABLE SCHEDULE BUTTON

/* nav bar dropdown */
// const dropList = document.querySelector('.drop-down');
// // const closeBtn = document.querySelector('.close-btn');
// const sidebar = document.querySelector('.sidebar');

// dropList.addEventListener('click', function() {
//     sidebar.classList.toggle('show-sidebar');
//     // if (!dropList.classList.contains('drop-down-rotate')) {
//     dropList.classList.toggle('drop-down');
//     dropList.classList.toggle('drop-down-rotate');
//     // } else if (dropList.classList.contains('drop-down-rotate')) {
//     //     // dropList.classList.toggle('drop-down-rotate');
//     //     dropList.style.tranform = 'rotate(180deg)'
//     // }
//     // dropList.classList.toggle('drop-down');
// });

//  closeBtn.addEventListener('click', function() {
//     sidebar.classList.toggle('show-sidebar');
//     dropList.classList.toggle('drop-down-rotate');
//  });


//  const testimonials = [
//     {
//         id: 1,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'X',
//         name: 'Xavier R.',
//         service: 'Install or Repair a Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `On point on everything, he was very communitive, he kept me updated. Definitely affordable, I would refer him to anybody else.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 2,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'F',
//         name: 'Frank E.',
//         service: 'Install or Repair a Washer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `He&amp;#39;s a great guy. Went out of his way to get me a great price on everything.`,
//         description: `He is a great guy. Went out of his way to get me a great price on everything.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 3,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mike R.',
//         service: 'Install or Repair a Freezer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Good service always on time.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 4,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Angela S.',
//         service: 'Install or Repair an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great customer service, very professional.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 5,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Darius T.',
//         service: 'Install or Repair an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Everything was perfect!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 6,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Lynette H.',
//         service: 'Install or Replace a Major Electric Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I am satisfied with the service provided by Peter. He was quick to respond, courteous and accommodating to our needs. I will definitely recommend his services to my neighbors and friends.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 7,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Realine B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great communication. Great customer service. Thank you!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 8,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jeff D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I don't have my phone with me all time so Peter had a hard time reaching me. To his credit he never gave up. He arrived on time and did a great job fixing my refrigerator water dispenser at a very fair price.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 9,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Alex T.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Constant professional. Would highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 10,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'F',
//         name: 'Frederick S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Super nice and fast. Explained the issue clearly and showed me pictures of what was wrong. Even offered a way to save money if the issue was just a glitch.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 11,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Bryant V.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick response, reasonable pricing, good advice without pressure or up-selling`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 12,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jordi B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Excellent prompt service!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 13,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Danny Y.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Excellent service! Prompt, professional, and a can doâ attitude!`,
//         description: `Excellent service! Prompt, professional, and a can do attitude!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 14,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Denise S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very responsive and did a great job`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 15,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Allen P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter provided quality work, had a friendly attitude, and provided excellent customer service. Communication, Timeliness, and work quality was great Saved as a contact for future repairs or installs and would recommended to Family and Friends.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 16,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Janis L.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Ordered the right parts the very FIRST TIME KEPT his scheduled appointments on time FINISHED the job in a professional and timely manner Iâ m a Senior and he gave me all the info I needed to balance my fixed income Most of all, cleaned up all trash from the job.`,
//         // image: 'images/person-1.jpg',
//     },{
//         id: 17,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kevin W.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Does good work.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 18,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Marie F.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was very informative, he kept informed about the product and walked through the process. Our frig. Is now fixed thanks to Peter and his knowledge, very polite. Yes we will call Peter again if needed.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 19,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Judy W.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Worked quickly and effeciently.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 20,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Stanley R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He cared to satisfy the customer.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 21,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Dustin S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very quick response. Even came out same day. Much appreciated!!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 22,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Ertun R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great service.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 23,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Brenda B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He is polite, a troubleshooter and took care of the issue above and beyond.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 24,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mary D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Extremely knowledgeable, polite and professional.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 25,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Ernesto P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `The tech was friendly, ready for the job and explained everything he was doing. He verified his diagnosis with a colleague. We agreed that a new machine would be a better option. I will be calling on them for any future appliance issues as they do work on any appliances.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 26,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kelly A.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very responsive to job request and quickly got the job done.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 27,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `This Company and Peter in particular were excellent , quick to respond,, and more than willing to be flexible in meeting my needs. Peter quickly did troubleshooting on the OTR GE Microwave and replaced a microwave diode. I will definitely use this company again and refer them to my neighbors.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 28,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Deborah B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `A GREAT EXPERIENCE OVERALL. THE TECHNICIAN WAS VERY PROFESSIONAL AND PERSONABLE .HE DID A GREAT JOB.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 29,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jeanette R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very knowledgeable and prompt professional. Highly recommended.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 30,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Janice S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very personable and friendly electrician`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 31,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Marlyn C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great electrician. Very knowledgeable.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 32,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'James P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Customer Service Pro, Appointment Time Sensitive, Communication Correct, Returned With Part To Complete The Effectively??`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 33,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Chris H.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very friendly, quick to respond, good work.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 34,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sharalyn Z.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Had to order part. The part came in ahead of schedule. Peter called to say part was in and came out within an hour to install. Would hire only him if needed.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 35,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'P',
//         name: 'Patrick D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick efficient and professional. He came in and got down to business diagnosed the issue ordered the part completed the job. At the end he went back Explained what caused the issue and what things might be done in the future to help avoid it.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 36,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Brent H.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, I&amp;#39;ll be calling him.`,
//         description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, Ill be calling him.`,

//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 37,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'G',
//         name: 'Gary C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `No one wants to find a leak their refrigerator develop a leak late on Friday afternoonâ ¦.waiting until Monday for repair just is not an option! Peter understood my concern and was able to schedule a visit early Saturday morning. He was able identify an evaporation drain blockage, clear it, and eliminate the ice build up that was causing the leak. He also cleaned the internal coils to boost efficiency and tighten a loose freezer handle to make our fridge work like new.. Peterâ s work was excellent and his charge very reasonable. I gladly recommend Peter Refrigerator Repair for any of your Fridge needs. 951-729-0614.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 38,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Erin T.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was flexible with my schedule, communicated regularly, and walked me through his troubleshooting. He was knowledgeable about the appliance and polite. I would recommend his service to others.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 39,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Joanne C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was on time, friendly, and very knowledgeable. He had to order parts but came back as promised and fixed my Samsung dryer. Very happy with his service. I highly recommend Peter?s appliance.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 40,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Cindy D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great work ð ð . Will definitely recommend. ð ¯ very pleased. Knowledge-based repair was well worth it.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 41,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'P',
//         name: 'Paul S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very courteous and friendly.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 42,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Michelle M.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Evaluated the issue and had a fast solution. Once replacement parts came, he came back and completed the repairs timely. Professional and quick. Would recommend/refer to a friend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 43,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Christine M.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was honest. On time. Got our part earlier than expected. Excellent work! Would recommend him to anyone.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 44,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kimberly U.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was great, I will hire him for all my future projects or repairs.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 45,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Micheal Y.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick and efficient. The part was delivered earlier than expected and he was able to installed it asap. Would highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 46,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Lisa B.',
//         service: 'Install or Replace a Major Electric Applaince',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I hired Peter to install two major appliances. The install had a few major setbacks, but Peter was able to overcome the manufacturer&#39;s error and install the appliance despite the missing pieces. Peter is kind, courteous, helpful and knowledgeable. I will definitely be using Peter again.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 47,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Randy B.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was quick to reschedule to meet my needs and came over on a weekend. He quickly diagnosed the issue and provided good consultation on repair and/or replacement options.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 48,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Bruce F.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was quick and efficient. Very knowledgeable and diligent in his work. Very honest, courteous and straightforward. He quickly diagnosed the problem and provided good consultation during and after the repair. I highly recommend him.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 49,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jim F.',
//         service: 'Install or Replace a Major Gas Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I purchased a gas cooktop on line. It was a bit too large for the hole in my granite counter top. It took him several hours of grinding and three house calls to get to fit. Install went well after it fit in. Peter was very patient during a struggle to make my mistake workout in the end. Good value for a job well done. If I need any appliance repairs in the future he is my go to guy.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 50,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jim F.',
//         service: 'Install or Replace a Major Electric Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `A simple install turned into a major problem but Peter was up to the task. Where others would have walked away he preserved to get the job done.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 51,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Adolfo V.',
//         service: 'Repair or Service an Oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Gentleman was on time and very courteous.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 52,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'G',
//         name: 'Gina S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter started working on my washing machine repair and noted the problem. Despite the first and second motor not working, on the third attempt he was finally able to get a good motor. Peters Appliance was very patient and explained in detail what was wrong with my washing machine and finally was able to repair it. Highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 53,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'June K.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He worked his heart out to get my dryer vent cleaned as well as the dryer itself. Would recommend!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 54,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Linda C.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `honest, responsibe, reasonable`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 55,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Juan C.',
//         service: 'Repair or Service a Oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was readily available, at a moments notice, to assess issues that we were having with our dual oven. He provided an exceptional analysis of the issues plaguing our appliance, gave a thorough overview of what would be required to fix the issues, and completed the work in an expedient manner! Peter is an expert in servicing all major appliances in the kitchen and will be coming back to our home to fix other appliances that are bearing some service/repair soon. So, if you are in need of any appliance repairs, Peter is your guy! We were very pleased and grateful for Peterâ s work completed at our home.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 56,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jane J.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `his a nice guy and will work with you and is a perfectionist.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 57,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kevin T.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter is really good at communicating, he made the experience go smoothly.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 58,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mark K.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peterâ s Appliance.`,
//         description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peter's Appliance.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 59,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Karol T.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Knowledgeable, helpful and professional. We will be calling on him again in the future when we need help with our appliances.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 60,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John M.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He clearly explained what was needed to be done before each major step. He explained what the choices were for repair. My clothes dryer is working again, a board was replaced because the relays were not opening leaving the motor running. The motor now runs and everything else now works, and stops when it is suppose to.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 61,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sarah T.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Scheduled in to come over very quickly. Was friendly, fast and efficient. Would recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 62,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John M.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He got the stuff repaired. Gave useful advice.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 63,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mona S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn&amp;#39;t feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
//         description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn't feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 64,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Richard S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I hired Peter after 2 other repair people did not fix the problem with my motherâ s fridge. Peter was a complete professional and quickly diagnosed the problem and ordered the parts. He communicated every step of the process along the way and things are working like new now. We highly recommend him and will be reaching out if we need services in the future!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 65,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'D.j J.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Prompt, friendly, and thorough repair.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 66,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Stephen C.',
//         service: 'Repair or Service an oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `excellent service and worked with me on price.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 67,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'V',
//         name: 'Vanessa G.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was professional and courteous - we have a Viking dishwasher that needed diagnostic and malfunction attention. Peter was thorough in his work and laid out materials to protect the floor, which we appreciated. He took all the time required to find the issue and provide us with an estimate for the work the same day. We&amp;#39;ll be using Peter exclusively for all our Appliance needs.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 68,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Richard B.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Doing a great job.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 69,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Steve S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great customer service !!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 70,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sandra D.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was professional, courteous and knowledgeable. He promptly repaired our KitchenAid dishwasher by diagnosing the problem, ordering the correct parts, and getting us up and running again. We would definitely hire Peter again in the future. It was a pleasure to work with him.`,
//         // image: 'images/person-1.jpg',
//     },
    
    
//  ];

//  /* selecting html elements for testimonials */

//  const name = document.querySelector('.testimonial-name');
//  const star = document.querySelector('.star');
//  const review = document.querySelector('.testimonial-review');
//  const service = document.querySelector('.testimonial-service');
//  const logo = document.querySelector('.logo-review');

//  const contentArea = document.querySelector('.testimonials');
// console.log(contentArea);
// //  if (logo.textContent === 'X' || logo.textContent === 'F') {
// //     console.log('Hello X');
// //  }

//  let currentItem = 0;
//  window.addEventListener('DOMContentLoaded', () => {
//     showTestimonials(currentItem);
//  })

// //  currentItem = 0;

//  function showTestimonials(person) {
//     const item = testimonials[person];
//     name.textContent = item.name;
//     // service.textContent = item.service;
//     review.textContent = item.description;
//     logo.textContent = item.logo;
//     // star.src = item.star;
// //     currentItem++;

// //      if (currentItem < 0) {
// //     currentItem = testimonials.length - 1;
// //     showTestimonials(currentItem);
// //  }
// //     setTimeout(showTestimonials, 3000)
// // if (logo.textContent === 'X' || logo.textContent === 'F') {
// //     console.log('Hello X');
// //  }
// switch (logo.textContent) {
//     case 'A':
//         logo.style.backgroundColor = 'rgb(255, 0, 0)';
//     break;
//     case 'B':
//         logo.style.backgroundColor = 'rgb(209, 30, 30)';
//     break;
//     case 'Chris':
//         // logo.style.backgroundColor = 'rgb(272, 30, 209)';
//         logo.style.backgroundColor = 'rgb(272, 30, 209)';
//     break;
//     case 'C':
//         logo.style.backgroundColor = 'rgb(272, 30, 209)';
//         // logo.style.backgroundColor = 'rgb(272, 30, 209)';
//     break;
//     case 'D':
//         logo.style.backgroundColor = 'rgb(30, 126, 209)';
//     break;
//     case 'E':
//         logo.style.backgroundColor = 'rgb(30, 209, 173)';
//     break;
//     case 'F':
//         logo.style.backgroundColor = 'rgb(209, 114, 30)';
//     break;
//     case 'G':
//         logo.style.backgroundColor = 'rgb(155, 209, 30)';
//     break;
//     case 'H':
//         logo.style.backgroundColor = 'rgb(201, 128, 159)';
//     break;
//     case 'I':
//         logo.style.backgroundColor = 'rgb(143, 128, 201)';
//     break;
//     case 'J':
//         logo.style.backgroundColor = 'rgb(25, 126, 129)';
//     break;
//     case 'K':
//         logo.style.backgroundColor = 'rgb(49, 129, 25)';
//     break;
//     case 'L':
//         logo.style.backgroundColor = 'rgb(149, 148, 123)';
//     break;
//     case 'M':
//         logo.style.backgroundColor = 'rgb(98, 49, 34)';
//     break;
//     case 'N':
//         logo.style.backgroundColor = 'rgb(98, 34, 90)';
//     break;
//     case 'O':
//         logo.style.backgroundColor = 'rgb(34, 81, 98)';
//     break;
//     case 'P':
//         logo.style.backgroundColor = 'rgb(236, 225, 123)';
//     break;
//     case 'Q':
//         logo.style.backgroundColor = 'rgb(155, 64, 158)';
//     break;
//     case 'R':
//         logo.style.backgroundColor = 'rgb(78, 164, 132)';
//     break;
//     case 'S':
//         logo.style.backgroundColor = 'rgb(78, 124, 164)';
//     break;
//     case 'T':
//         logo.style.backgroundColor = 'rgb(162, 144, 74)';
//     break;
//     case 'U':
//         logo.style.backgroundColor = 'rgb(74, 162, 136)';
//     break;
//     case 'V':
//         logo.style.backgroundColor = 'rgb(219, 179, 133)';
//     break;
//     case 'W':
//         logo.style.backgroundColor = 'rgb(219, 133, 159)';
//     break;
//     case 'X':
//         logo.style.backgroundColor = 'rgb(0, 255, 0)';
//         console.log('X');
//     break;
//     case 'Y':
//         logo.style.backgroundColor = 'rgb(0, 0, 255)';
//     break;
//     case 'Z':
//         logo.style.backgroundColor = 'rgb(173, 219, 133)';
//     break;
//     default: logo.style.backgroundColor = 'rgb(128, 128, 128)'
// }
//  }

//  function next() {
//     currentItem++;

//      if (currentItem > testimonials.length - 1) {
//     // currentItem = testimonials.length - 1;
//     currentItem = 0;
//     // showTestimonials(currentItem);
//     contentArea.innerHTML = currentItem;
//  } 
// //  else {
// //     i = 0;
// //     contentArea.innerHTML = testimonials[i]
// //  }
//     showTestimonials(currentItem);
//     setTimeout(next, 4000);
//  }
}
//TESTIMONIAL PAGE CODE
//  const testimonials = [
//     {
//         id: 1,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'X',
//         name: 'Xavier R.',
//         service: 'Install or Repair a Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `On point on everything, he was very communitive, he kept me updated. Definitely affordable, I would refer him to anybody else.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 2,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'F',
//         name: 'Frank E.',
//         service: 'Install or Repair a Washer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `He&amp;#39;s a great guy. Went out of his way to get me a great price on everything.`,
//         description: `He is a great guy. Went out of his way to get me a great price on everything.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 3,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mike R.',
//         service: 'Install or Repair a Freezer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Good service always on time.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 4,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Angela S.',
//         service: 'Install or Repair an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great customer service, very professional.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 5,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Darius T.',
//         service: 'Install or Repair an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Everything was perfect!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 6,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Lynette H.',
//         service: 'Install or Replace a Major Electric Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I am satisfied with the service provided by Peter. He was quick to respond, courteous and accommodating to our needs. I will definitely recommend his services to my neighbors and friends.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 7,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Realine B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great communication. Great customer service. Thank you!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 8,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jeff D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I don't have my phone with me all time so Peter had a hard time reaching me. To his credit he never gave up. He arrived on time and did a great job fixing my refrigerator water dispenser at a very fair price.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 9,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Alex T.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Constant professional. Would highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 10,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'F',
//         name: 'Frederick S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Super nice and fast. Explained the issue clearly and showed me pictures of what was wrong. Even offered a way to save money if the issue was just a glitch.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 11,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Bryant V.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick response, reasonable pricing, good advice without pressure or up-selling`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 12,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jordi B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Excellent prompt service!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 13,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Danny Y.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Excellent service! Prompt, professional, and a can doâ attitude!`,
//         description: `Excellent service! Prompt, professional, and a can do attitude!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 14,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Denise S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very responsive and did a great job`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 15,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Allen P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter provided quality work, had a friendly attitude, and provided excellent customer service. Communication, Timeliness, and work quality was great Saved as a contact for future repairs or installs and would recommended to Family and Friends.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 16,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Janis L.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Ordered the right parts the very FIRST TIME KEPT his scheduled appointments on time FINISHED the job in a professional and timely manner Iâ m a Senior and he gave me all the info I needed to balance my fixed income Most of all, cleaned up all trash from the job.`,
//         // image: 'images/person-1.jpg',
//     },{
//         id: 17,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kevin W.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Does good work.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 18,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Marie F.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was very informative, he kept informed about the product and walked through the process. Our frig. Is now fixed thanks to Peter and his knowledge, very polite. Yes we will call Peter again if needed.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 19,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Judy W.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Worked quickly and effeciently.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 20,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Stanley R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He cared to satisfy the customer.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 21,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Dustin S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very quick response. Even came out same day. Much appreciated!!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 22,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Ertun R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great service.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 23,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Brenda B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He is polite, a troubleshooter and took care of the issue above and beyond.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 24,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mary D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Extremely knowledgeable, polite and professional.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 25,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Ernesto P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `The tech was friendly, ready for the job and explained everything he was doing. He verified his diagnosis with a colleague. We agreed that a new machine would be a better option. I will be calling on them for any future appliance issues as they do work on any appliances.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 26,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kelly A.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very responsive to job request and quickly got the job done.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 27,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `This Company and Peter in particular were excellent , quick to respond,, and more than willing to be flexible in meeting my needs. Peter quickly did troubleshooting on the OTR GE Microwave and replaced a microwave diode. I will definitely use this company again and refer them to my neighbors.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 28,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'Deborah B.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `A GREAT EXPERIENCE OVERALL. THE TECHNICIAN WAS VERY PROFESSIONAL AND PERSONABLE .HE DID A GREAT JOB.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 29,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jeanette R.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very knowledgeable and prompt professional. Highly recommended.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 30,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Janice S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very personable and friendly electrician`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 31,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Marlyn C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great electrician. Very knowledgeable.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 32,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'James P.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Customer Service Pro, Appointment Time Sensitive, Communication Correct, Returned With Part To Complete The Effectively??`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 33,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Chris H.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very friendly, quick to respond, good work.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 34,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sharalyn Z.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Had to order part. The part came in ahead of schedule. Peter called to say part was in and came out within an hour to install. Would hire only him if needed.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 35,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'P',
//         name: 'Patrick D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick efficient and professional. He came in and got down to business diagnosed the issue ordered the part completed the job. At the end he went back Explained what caused the issue and what things might be done in the future to help avoid it.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 36,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Brent H.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, I&amp;#39;ll be calling him.`,
//         description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, Ill be calling him.`,

//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 37,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'G',
//         name: 'Gary C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `No one wants to find a leak their refrigerator develop a leak late on Friday afternoonâ ¦.waiting until Monday for repair just is not an option! Peter understood my concern and was able to schedule a visit early Saturday morning. He was able identify an evaporation drain blockage, clear it, and eliminate the ice build up that was causing the leak. He also cleaned the internal coils to boost efficiency and tighten a loose freezer handle to make our fridge work like new.. Peterâ s work was excellent and his charge very reasonable. I gladly recommend Peter Refrigerator Repair for any of your Fridge needs. 951-729-0614.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 38,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'E',
//         name: 'Erin T.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was flexible with my schedule, communicated regularly, and walked me through his troubleshooting. He was knowledgeable about the appliance and polite. I would recommend his service to others.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 39,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Joanne C.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was on time, friendly, and very knowledgeable. He had to order parts but came back as promised and fixed my Samsung dryer. Very happy with his service. I highly recommend Peter?s appliance.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 40,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Cindy D.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great work ð ð . Will definitely recommend. ð ¯ very pleased. Knowledge-based repair was well worth it.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 41,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'P',
//         name: 'Paul S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Very courteous and friendly.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 42,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Michelle M.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Evaluated the issue and had a fast solution. Once replacement parts came, he came back and completed the repairs timely. Professional and quick. Would recommend/refer to a friend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 43,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'C',
//         name: 'Christine M.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was honest. On time. Got our part earlier than expected. Excellent work! Would recommend him to anyone.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 44,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kimberly U.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was great, I will hire him for all my future projects or repairs.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 45,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Micheal Y.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Quick and efficient. The part was delivered earlier than expected and he was able to installed it asap. Would highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 46,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Lisa B.',
//         service: 'Install or Replace a Major Electric Applaince',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I hired Peter to install two major appliances. The install had a few major setbacks, but Peter was able to overcome the manufacturer&#39;s error and install the appliance despite the missing pieces. Peter is kind, courteous, helpful and knowledgeable. I will definitely be using Peter again.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 47,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Randy B.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was quick to reschedule to meet my needs and came over on a weekend. He quickly diagnosed the issue and provided good consultation on repair and/or replacement options.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 48,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'B',
//         name: 'Bruce F.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was quick and efficient. Very knowledgeable and diligent in his work. Very honest, courteous and straightforward. He quickly diagnosed the problem and provided good consultation during and after the repair. I highly recommend him.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 49,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jim F.',
//         service: 'Install or Replace a Major Gas Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I purchased a gas cooktop on line. It was a bit too large for the hole in my granite counter top. It took him several hours of grinding and three house calls to get to fit. Install went well after it fit in. Peter was very patient during a struggle to make my mistake workout in the end. Good value for a job well done. If I need any appliance repairs in the future he is my go to guy.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 50,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jim F.',
//         service: 'Install or Replace a Major Electric Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `A simple install turned into a major problem but Peter was up to the task. Where others would have walked away he preserved to get the job done.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 51,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'A',
//         name: 'Adolfo V.',
//         service: 'Repair or Service an Oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Gentleman was on time and very courteous.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 52,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'G',
//         name: 'Gina S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter started working on my washing machine repair and noted the problem. Despite the first and second motor not working, on the third attempt he was finally able to get a good motor. Peters Appliance was very patient and explained in detail what was wrong with my washing machine and finally was able to repair it. Highly recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 53,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'June K.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He worked his heart out to get my dryer vent cleaned as well as the dryer itself. Would recommend!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 54,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'L',
//         name: 'Linda C.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `honest, responsibe, reasonable`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 55,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Juan C.',
//         service: 'Repair or Service a Oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was readily available, at a moments notice, to assess issues that we were having with our dual oven. He provided an exceptional analysis of the issues plaguing our appliance, gave a thorough overview of what would be required to fix the issues, and completed the work in an expedient manner! Peter is an expert in servicing all major appliances in the kitchen and will be coming back to our home to fix other appliances that are bearing some service/repair soon. So, if you are in need of any appliance repairs, Peter is your guy! We were very pleased and grateful for Peterâ s work completed at our home.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 56,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'Jane J.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `his a nice guy and will work with you and is a perfectionist.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 57,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Kevin T.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter is really good at communicating, he made the experience go smoothly.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 58,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mark K.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peterâ s Appliance.`,
//         description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peter's Appliance.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 59,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'K',
//         name: 'Karol T.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Knowledgeable, helpful and professional. We will be calling on him again in the future when we need help with our appliances.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 60,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John M.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He clearly explained what was needed to be done before each major step. He explained what the choices were for repair. My clothes dryer is working again, a board was replaced because the relays were not opening leaving the motor running. The motor now runs and everything else now works, and stops when it is suppose to.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 61,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sarah T.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Scheduled in to come over very quickly. Was friendly, fast and efficient. Would recommend.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 62,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'J',
//         name: 'John M.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `He got the stuff repaired. Gave useful advice.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 63,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'M',
//         name: 'Mona S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         // description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn&amp;#39;t feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
//         description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn't feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 64,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Richard S.',
//         service: 'Repair or Service an Appliance',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `I hired Peter after 2 other repair people did not fix the problem with my motherâ s fridge. Peter was a complete professional and quickly diagnosed the problem and ordered the parts. He communicated every step of the process along the way and things are working like new now. We highly recommend him and will be reaching out if we need services in the future!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 65,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'D',
//         name: 'D.j J.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Prompt, friendly, and thorough repair.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 66,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Stephen C.',
//         service: 'Repair or Service an oven or Stovetop',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `excellent service and worked with me on price.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 67,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'V',
//         name: 'Vanessa G.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was professional and courteous - we have a Viking dishwasher that needed diagnostic and malfunction attention. Peter was thorough in his work and laid out materials to protect the floor, which we appreciated. He took all the time required to find the issue and provide us with an estimate for the work the same day. We&amp;#39;ll be using Peter exclusively for all our Appliance needs.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 68,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'R',
//         name: 'Richard B.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Doing a great job.`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 69,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Steve S.',
//         service: 'Repair or Service a Clothes Washer or Dryer',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Great customer service !!`,
//         // image: 'images/person-1.jpg',
//     },
//     {
//         id: 70,
//         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
//         rank: '5.0',
//         logo: 'S',
//         name: 'Sandra D.',
//         service: 'Repair or Service a Dishwasher',
//         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
//         description: `Peter was professional, courteous and knowledgeable. He promptly repaired our KitchenAid dishwasher by diagnosing the problem, ordering the correct parts, and getting us up and running again. We would definitely hire Peter again in the future. It was a pleasure to work with him.`,
//         // image: 'images/person-1.jpg',
//     },
    
    
//  ];

//  const contentArea = document.querySelector('.testimonials');
//  contentArea.innerHTML = '';
//  testimonials.forEach((person) => {
//     const name = person.name;
//     const star = person.star;
//     // 👇 Create 5 stars (adjust this if needed)
//   const starIcons = new Array(5).fill(star).join('');
//     const review = person.description;
//     const logo = person.logo;
//     // console.log(name);

//     const testimonial_container = `
//         <div class='title_flex'>
//          <p class="logo-review">${logo}</p>
//          <p class="testimonial-name">${name}</p>
//          </div>
//         <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
//         <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
//         <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
//         <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
//         <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
//         <p class="testimonial-review">${review}</p>
        
        
//     `;
//     // name.innerText = `${name}`;
//     // star.innerText = `${star}`;
//     // review.innerText = `${review}`;
//     // logo.innerText = `${logo}`;
//     contentArea.innerHTML += testimonial_container;
//  })
//  ;
//  /* selecting html elements for testimonials */
// // document.addEventListener('DOMContentLoaded', () => {
//  const name = document.querySelector('.testimonial-name');
//  const star = document.querySelector('.star');
//  const review = document.querySelector('.testimonial-review');
//  const service = document.querySelector('.testimonial-service');
//  const logo = document.querySelector('.logo-review');

// //  const contentArea = document.querySelector('.testimonials');

// // if (name && star && review && service && logo && contentArea) {
// //     const testimonials = [
// //     {
// //         id: 1,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'X',
// //         name: 'Xavier R.',
// //         service: 'Install or Repair a Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `On point on everything, he was very communitive, he kept me updated. Definitely affordable, I would refer him to anybody else.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 2,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'F',
// //         name: 'Frank E.',
// //         service: 'Install or Repair a Washer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         // description: `He&amp;#39;s a great guy. Went out of his way to get me a great price on everything.`,
// //         description: `He is a great guy. Went out of his way to get me a great price on everything.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 3,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Mike R.',
// //         service: 'Install or Repair a Freezer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Good service always on time.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 4,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'A',
// //         name: 'Angela S.',
// //         service: 'Install or Repair an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great customer service, very professional.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 5,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'Darius T.',
// //         service: 'Install or Repair an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Everything was perfect!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 6,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'L',
// //         name: 'Lynette H.',
// //         service: 'Install or Replace a Major Electric Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `I am satisfied with the service provided by Peter. He was quick to respond, courteous and accommodating to our needs. I will definitely recommend his services to my neighbors and friends.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 7,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'R',
// //         name: 'Realine B.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great communication. Great customer service. Thank you!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 8,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jeff D.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `I don't have my phone with me all time so Peter had a hard time reaching me. To his credit he never gave up. He arrived on time and did a great job fixing my refrigerator water dispenser at a very fair price.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 9,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'A',
// //         name: 'Alex T.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Constant professional. Would highly recommend.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 10,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'F',
// //         name: 'Frederick S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Super nice and fast. Explained the issue clearly and showed me pictures of what was wrong. Even offered a way to save money if the issue was just a glitch.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 11,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'B',
// //         name: 'Bryant V.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Quick response, reasonable pricing, good advice without pressure or up-selling`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 12,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jordi B.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Excellent prompt service!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 13,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'Danny Y.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         // description: `Excellent service! Prompt, professional, and a can doâ attitude!`,
// //         description: `Excellent service! Prompt, professional, and a can do attitude!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 14,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'Denise S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very responsive and did a great job`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 15,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'A',
// //         name: 'Allen P.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter provided quality work, had a friendly attitude, and provided excellent customer service. Communication, Timeliness, and work quality was great Saved as a contact for future repairs or installs and would recommended to Family and Friends.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 16,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Janis L.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Ordered the right parts the very FIRST TIME KEPT his scheduled appointments on time FINISHED the job in a professional and timely manner Iâ m a Senior and he gave me all the info I needed to balance my fixed income Most of all, cleaned up all trash from the job.`,
// //         // image: 'images/person-1.jpg',
// //     },{
// //         id: 17,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'K',
// //         name: 'Kevin W.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Does good work.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 18,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Marie F.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was very informative, he kept informed about the product and walked through the process. Our frig. Is now fixed thanks to Peter and his knowledge, very polite. Yes we will call Peter again if needed.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 19,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Judy W.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Worked quickly and effeciently.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 20,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Stanley R.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `He cared to satisfy the customer.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 21,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'Dustin S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very quick response. Even came out same day. Much appreciated!!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 22,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'E',
// //         name: 'Ertun R.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great service.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 23,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'B',
// //         name: 'Brenda B.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `He is polite, a troubleshooter and took care of the issue above and beyond.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 24,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Mary D.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Extremely knowledgeable, polite and professional.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 25,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'E',
// //         name: 'Ernesto P.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `The tech was friendly, ready for the job and explained everything he was doing. He verified his diagnosis with a colleague. We agreed that a new machine would be a better option. I will be calling on them for any future appliance issues as they do work on any appliances.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 26,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'K',
// //         name: 'Kelly A.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very responsive to job request and quickly got the job done.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 27,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'John B.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `This Company and Peter in particular were excellent , quick to respond,, and more than willing to be flexible in meeting my needs. Peter quickly did troubleshooting on the OTR GE Microwave and replaced a microwave diode. I will definitely use this company again and refer them to my neighbors.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 28,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'Deborah B.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `A GREAT EXPERIENCE OVERALL. THE TECHNICIAN WAS VERY PROFESSIONAL AND PERSONABLE .HE DID A GREAT JOB.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 29,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jeanette R.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very knowledgeable and prompt professional. Highly recommended.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 30,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Janice S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very personable and friendly electrician`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 31,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Marlyn C.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great electrician. Very knowledgeable.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 32,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'James P.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Customer Service Pro, Appointment Time Sensitive, Communication Correct, Returned With Part To Complete The Effectively??`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 33,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'C',
// //         name: 'Chris H.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very friendly, quick to respond, good work.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 34,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Sharalyn Z.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Had to order part. The part came in ahead of schedule. Peter called to say part was in and came out within an hour to install. Would hire only him if needed.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 35,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'P',
// //         name: 'Patrick D.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Quick efficient and professional. He came in and got down to business diagnosed the issue ordered the part completed the job. At the end he went back Explained what caused the issue and what things might be done in the future to help avoid it.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 36,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'B',
// //         name: 'Brent H.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         // description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, I&amp;#39;ll be calling him.`,
// //         description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, Ill be calling him.`,

// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 37,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'G',
// //         name: 'Gary C.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `No one wants to find a leak their refrigerator develop a leak late on Friday afternoonâ ¦.waiting until Monday for repair just is not an option! Peter understood my concern and was able to schedule a visit early Saturday morning. He was able identify an evaporation drain blockage, clear it, and eliminate the ice build up that was causing the leak. He also cleaned the internal coils to boost efficiency and tighten a loose freezer handle to make our fridge work like new.. Peterâ s work was excellent and his charge very reasonable. I gladly recommend Peter Refrigerator Repair for any of your Fridge needs. 951-729-0614.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 38,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'E',
// //         name: 'Erin T.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was flexible with my schedule, communicated regularly, and walked me through his troubleshooting. He was knowledgeable about the appliance and polite. I would recommend his service to others.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 39,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Joanne C.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was on time, friendly, and very knowledgeable. He had to order parts but came back as promised and fixed my Samsung dryer. Very happy with his service. I highly recommend Peter?s appliance.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 40,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'C',
// //         name: 'Cindy D.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great work ð ð . Will definitely recommend. ð ¯ very pleased. Knowledge-based repair was well worth it.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 41,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'P',
// //         name: 'Paul S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Very courteous and friendly.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 42,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Michelle M.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Evaluated the issue and had a fast solution. Once replacement parts came, he came back and completed the repairs timely. Professional and quick. Would recommend/refer to a friend.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 43,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'C',
// //         name: 'Christine M.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was honest. On time. Got our part earlier than expected. Excellent work! Would recommend him to anyone.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 44,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'K',
// //         name: 'Kimberly U.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was great, I will hire him for all my future projects or repairs.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 45,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Micheal Y.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Quick and efficient. The part was delivered earlier than expected and he was able to installed it asap. Would highly recommend.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 46,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'L',
// //         name: 'Lisa B.',
// //         service: 'Install or Replace a Major Electric Applaince',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `I hired Peter to install two major appliances. The install had a few major setbacks, but Peter was able to overcome the manufacturer&#39;s error and install the appliance despite the missing pieces. Peter is kind, courteous, helpful and knowledgeable. I will definitely be using Peter again.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 47,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'R',
// //         name: 'Randy B.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was quick to reschedule to meet my needs and came over on a weekend. He quickly diagnosed the issue and provided good consultation on repair and/or replacement options.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 48,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'B',
// //         name: 'Bruce F.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was quick and efficient. Very knowledgeable and diligent in his work. Very honest, courteous and straightforward. He quickly diagnosed the problem and provided good consultation during and after the repair. I highly recommend him.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 49,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jim F.',
// //         service: 'Install or Replace a Major Gas Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `I purchased a gas cooktop on line. It was a bit too large for the hole in my granite counter top. It took him several hours of grinding and three house calls to get to fit. Install went well after it fit in. Peter was very patient during a struggle to make my mistake workout in the end. Good value for a job well done. If I need any appliance repairs in the future he is my go to guy.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 50,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jim F.',
// //         service: 'Install or Replace a Major Electric Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `A simple install turned into a major problem but Peter was up to the task. Where others would have walked away he preserved to get the job done.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 51,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'A',
// //         name: 'Adolfo V.',
// //         service: 'Repair or Service an Oven or Stovetop',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Gentleman was on time and very courteous.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 52,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'G',
// //         name: 'Gina S.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter started working on my washing machine repair and noted the problem. Despite the first and second motor not working, on the third attempt he was finally able to get a good motor. Peters Appliance was very patient and explained in detail what was wrong with my washing machine and finally was able to repair it. Highly recommend.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 53,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'June K.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `He worked his heart out to get my dryer vent cleaned as well as the dryer itself. Would recommend!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 54,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'L',
// //         name: 'Linda C.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `honest, responsibe, reasonable`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 55,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Juan C.',
// //         service: 'Repair or Service a Oven or Stovetop',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was readily available, at a moments notice, to assess issues that we were having with our dual oven. He provided an exceptional analysis of the issues plaguing our appliance, gave a thorough overview of what would be required to fix the issues, and completed the work in an expedient manner! Peter is an expert in servicing all major appliances in the kitchen and will be coming back to our home to fix other appliances that are bearing some service/repair soon. So, if you are in need of any appliance repairs, Peter is your guy! We were very pleased and grateful for Peterâ s work completed at our home.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 56,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'Jane J.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `his a nice guy and will work with you and is a perfectionist.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 57,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'K',
// //         name: 'Kevin T.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter is really good at communicating, he made the experience go smoothly.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 58,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Mark K.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         // description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peterâ s Appliance.`,
// //         description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peter's Appliance.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 59,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'K',
// //         name: 'Karol T.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Knowledgeable, helpful and professional. We will be calling on him again in the future when we need help with our appliances.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 60,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'John M.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `He clearly explained what was needed to be done before each major step. He explained what the choices were for repair. My clothes dryer is working again, a board was replaced because the relays were not opening leaving the motor running. The motor now runs and everything else now works, and stops when it is suppose to.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 61,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Sarah T.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Scheduled in to come over very quickly. Was friendly, fast and efficient. Would recommend.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 62,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'J',
// //         name: 'John M.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `He got the stuff repaired. Gave useful advice.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 63,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'M',
// //         name: 'Mona S.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         // description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn&amp;#39;t feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
// //         description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn't feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 64,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'R',
// //         name: 'Richard S.',
// //         service: 'Repair or Service an Appliance',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `I hired Peter after 2 other repair people did not fix the problem with my motherâ s fridge. Peter was a complete professional and quickly diagnosed the problem and ordered the parts. He communicated every step of the process along the way and things are working like new now. We highly recommend him and will be reaching out if we need services in the future!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 65,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'D',
// //         name: 'D.j J.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Prompt, friendly, and thorough repair.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 66,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Stephen C.',
// //         service: 'Repair or Service an oven or Stovetop',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `excellent service and worked with me on price.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 67,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'V',
// //         name: 'Vanessa G.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was professional and courteous - we have a Viking dishwasher that needed diagnostic and malfunction attention. Peter was thorough in his work and laid out materials to protect the floor, which we appreciated. He took all the time required to find the issue and provide us with an estimate for the work the same day. We&amp;#39;ll be using Peter exclusively for all our Appliance needs.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 68,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'R',
// //         name: 'Richard B.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Doing a great job.`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 69,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Steve S.',
// //         service: 'Repair or Service a Clothes Washer or Dryer',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Great customer service !!`,
// //         // image: 'images/person-1.jpg',
// //     },
// //     {
// //         id: 70,
// //         star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
// //         rank: '5.0',
// //         logo: 'S',
// //         name: 'Sandra D.',
// //         service: 'Repair or Service a Dishwasher',
// //         // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
// //         description: `Peter was professional, courteous and knowledgeable. He promptly repaired our KitchenAid dishwasher by diagnosing the problem, ordering the correct parts, and getting us up and running again. We would definitely hire Peter again in the future. It was a pleasure to work with him.`,
// //         // image: 'images/person-1.jpg',
// //     },
    
    
// //  ];
// // }

// //  if (logo.textContent === 'X' || logo.textContent === 'F') {
// //     console.log('Hello X');
// //  }

// //  let currentItem = 0;
// //  window.addEventListener('DOMContentLoaded', () => {
// //     showTestimonials(currentItem);
// //  })

// //  currentItem = 0;

//  function showTestimonials(person) {
//     const item = testimonials[person];
//     name.textContent = item.name;
//     // service.textContent = item.service;
//     review.textContent = item.description;
//     logo.textContent = item.logo;
//     // const div = document.createElement('div');
//     // contentArea.innerHTML = currentItem;
//     // div.append(star, review, logo);
//     // contentArea.append(div);
//     // contentArea.append(name, star, review, logo);
//     star.src = item.star;
// //     currentItem++;

// //      if (currentItem < 0) {
// //     currentItem = testimonials.length - 1;
// //     showTestimonials(currentItem);
// //  }
// //     setTimeout(showTestimonials, 3000)
// // if (logo.textContent === 'X' || logo.textContent === 'F') {
// //     console.log('Hello X');
// //  }
// switch (logo.textContent) {
//     case 'A':
//         logo.style.backgroundColor = 'rgb(255, 0, 0)';
//     break;
//     case 'B':
//         logo.style.backgroundColor = 'rgb(209, 30, 30)';
//     break;
//     case 'Chris':
//         // logo.style.backgroundColor = 'rgb(272, 30, 209)';
//         logo.style.backgroundColor = 'rgb(272, 30, 209)';
//     break;
//     case 'C':
//         logo.style.backgroundColor = 'rgb(272, 30, 209)';
//         // logo.style.backgroundColor = 'rgb(272, 30, 209)';
//     break;
//     case 'D':
//         logo.style.backgroundColor = 'rgb(30, 126, 209)';
//     break;
//     case 'E':
//         logo.style.backgroundColor = 'rgb(30, 209, 173)';
//     break;
//     case 'F':
//         logo.style.backgroundColor = 'rgb(209, 114, 30)';
//     break;
//     case 'G':
//         logo.style.backgroundColor = 'rgb(155, 209, 30)';
//     break;
//     case 'H':
//         logo.style.backgroundColor = 'rgb(201, 128, 159)';
//     break;
//     case 'I':
//         logo.style.backgroundColor = 'rgb(143, 128, 201)';
//     break;
//     case 'J':
//         logo.style.backgroundColor = 'rgb(25, 126, 129)';
//     break;
//     case 'K':
//         logo.style.backgroundColor = 'rgb(49, 129, 25)';
//     break;
//     case 'L':
//         logo.style.backgroundColor = 'rgb(149, 148, 123)';
//     break;
//     case 'M':
//         logo.style.backgroundColor = 'rgb(98, 49, 34)';
//     break;
//     case 'N':
//         logo.style.backgroundColor = 'rgb(98, 34, 90)';
//     break;
//     case 'O':
//         logo.style.backgroundColor = 'rgb(34, 81, 98)';
//     break;
//     case 'P':
//         logo.style.backgroundColor = 'rgb(236, 225, 123)';
//     break;
//     case 'Q':
//         logo.style.backgroundColor = 'rgb(155, 64, 158)';
//     break;
//     case 'R':
//         logo.style.backgroundColor = 'rgb(78, 164, 132)';
//     break;
//     case 'S':
//         logo.style.backgroundColor = 'rgb(78, 124, 164)';
//     break;
//     case 'T':
//         logo.style.backgroundColor = 'rgb(162, 144, 74)';
//     break;
//     case 'U':
//         logo.style.backgroundColor = 'rgb(74, 162, 136)';
//     break;
//     case 'V':
//         logo.style.backgroundColor = 'rgb(219, 179, 133)';
//     break;
//     case 'W':
//         logo.style.backgroundColor = 'rgb(219, 133, 159)';
//     break;
//     case 'X':
//         logo.style.backgroundColor = 'rgb(0, 255, 0)';
//         // console.log('X');
//     break;
//     case 'Y':
//         logo.style.backgroundColor = 'rgb(0, 0, 255)';
//     break;
//     case 'Z':
//         logo.style.backgroundColor = 'rgb(173, 219, 133)';
//     break;
//     default: logo.style.backgroundColor = 'rgb(128, 128, 128)'
// }
//  } 
