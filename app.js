
const dropList = document.querySelector('.drop-down');
const closeBtn1 = document.querySelector('.close-btn');
// const close = document.querySelector('.close');
const sidebar1 = document.querySelector('.sidebar');

dropList.addEventListener('click', function () {
    sidebar1.classList.toggle('show-sidebar');
    // if (!dropList.classList.contains('drop-down-rotate')) {
    dropList.classList.toggle('drop-down');
    dropList.classList.toggle('drop-down-rotate');
    // } else if (dropList.classList.contains('drop-down-rotate')) {
    //     // dropList.classList.toggle('drop-down-rotate');
    //     dropList.style.tranform = 'rotate(180deg)'
    // }
    // dropList.classList.toggle('drop-down');
});

// close.addEventListener('click', () => {
//     sidebar.classList.toggle('show-sidebar');
//     dropList.classList.toggle('drop-down-rotate');
// })

closeBtn1.addEventListener('click', function () {
    sidebar1.classList.remove('show-sidebar');
    dropList.classList.toggle('drop-down-rotate');
});

 const testimonials = [
    {
        id: 1,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'X',
        name: 'Xavier R.',
        service: 'Install or Repair a Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `On point on everything, he was very communitive, he kept me updated. Definitely affordable, I would refer him to anybody else.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 2,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'F',
        name: 'Frank E.',
        service: 'Install or Repair a Washer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        // description: `He&amp;#39;s a great guy. Went out of his way to get me a great price on everything.`,
        description: `He is a great guy. Went out of his way to get me a great price on everything.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 3,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Mike R.',
        service: 'Install or Repair a Freezer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Good service always on time.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 4,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'A',
        name: 'Angela S.',
        service: 'Install or Repair an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great customer service, very professional.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 5,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'Darius T.',
        service: 'Install or Repair an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Everything was perfect!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 6,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'L',
        name: 'Lynette H.',
        service: 'Install or Replace a Major Electric Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `I am satisfied with the service provided by Peter. He was quick to respond, courteous and accommodating to our needs. I will definitely recommend his services to my neighbors and friends.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 7,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'R',
        name: 'Realine B.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great communication. Great customer service. Thank you!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 8,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jeff D.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `I don't have my phone with me all time so Peter had a hard time reaching me. To his credit he never gave up. He arrived on time and did a great job fixing my refrigerator water dispenser at a very fair price.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 9,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'A',
        name: 'Alex T.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Constant professional. Would highly recommend.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 10,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'F',
        name: 'Frederick S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Super nice and fast. Explained the issue clearly and showed me pictures of what was wrong. Even offered a way to save money if the issue was just a glitch.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 11,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'B',
        name: 'Bryant V.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Quick response, reasonable pricing, good advice without pressure or up-selling`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 12,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jordi B.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Excellent prompt service!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 13,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'Danny Y.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        // description: `Excellent service! Prompt, professional, and a can doâ attitude!`,
        description: `Excellent service! Prompt, professional, and a can do attitude!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 14,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'Denise S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very responsive and did a great job`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 15,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'A',
        name: 'Allen P.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter provided quality work, had a friendly attitude, and provided excellent customer service. Communication, Timeliness, and work quality was great Saved as a contact for future repairs or installs and would recommended to Family and Friends.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 16,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Janis L.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Ordered the right parts the very FIRST TIME KEPT his scheduled appointments on time FINISHED the job in a professional and timely manner Iâ m a Senior and he gave me all the info I needed to balance my fixed income Most of all, cleaned up all trash from the job.`,
        // image: 'images/person-1.jpg',
    },{
        id: 17,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'K',
        name: 'Kevin W.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Does good work.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 18,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Marie F.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was very informative, he kept informed about the product and walked through the process. Our frig. Is now fixed thanks to Peter and his knowledge, very polite. Yes we will call Peter again if needed.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 19,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Judy W.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Worked quickly and effeciently.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 20,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Stanley R.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `He cared to satisfy the customer.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 21,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'Dustin S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very quick response. Even came out same day. Much appreciated!!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 22,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'E',
        name: 'Ertun R.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great service.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 23,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'B',
        name: 'Brenda B.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `He is polite, a troubleshooter and took care of the issue above and beyond.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 24,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Mary D.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Extremely knowledgeable, polite and professional.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 25,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'E',
        name: 'Ernesto P.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `The tech was friendly, ready for the job and explained everything he was doing. He verified his diagnosis with a colleague. We agreed that a new machine would be a better option. I will be calling on them for any future appliance issues as they do work on any appliances.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 26,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'K',
        name: 'Kelly A.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very responsive to job request and quickly got the job done.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 27,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'John B.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `This Company and Peter in particular were excellent , quick to respond,, and more than willing to be flexible in meeting my needs. Peter quickly did troubleshooting on the OTR GE Microwave and replaced a microwave diode. I will definitely use this company again and refer them to my neighbors.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 28,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'Deborah B.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `A GREAT EXPERIENCE OVERALL. THE TECHNICIAN WAS VERY PROFESSIONAL AND PERSONABLE .HE DID A GREAT JOB.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 29,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jeanette R.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very knowledgeable and prompt professional. Highly recommended.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 30,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Janice S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very personable and friendly electrician`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 31,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Marlyn C.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great electrician. Very knowledgeable.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 32,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'James P.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Customer Service Pro, Appointment Time Sensitive, Communication Correct, Returned With Part To Complete The Effectively??`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 33,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'C',
        name: 'Chris H.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very friendly, quick to respond, good work.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 34,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Sharalyn Z.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Had to order part. The part came in ahead of schedule. Peter called to say part was in and came out within an hour to install. Would hire only him if needed.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 35,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'P',
        name: 'Patrick D.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Quick efficient and professional. He came in and got down to business diagnosed the issue ordered the part completed the job. At the end he went back Explained what caused the issue and what things might be done in the future to help avoid it.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 36,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'B',
        name: 'Brent H.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        // description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, I&amp;#39;ll be calling him.`,
        description: `Peter went above and beyond to diagnosis the problem. I really appreciated him doing the due diligence to figure it out. He&amp;#39;s reliable and professional. If we have anymore repair needs, Ill be calling him.`,

        // image: 'images/person-1.jpg',
    },
    {
        id: 37,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'G',
        name: 'Gary C.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `No one wants to find a leak their refrigerator develop a leak late on Friday afternoonâ ¦.waiting until Monday for repair just is not an option! Peter understood my concern and was able to schedule a visit early Saturday morning. He was able identify an evaporation drain blockage, clear it, and eliminate the ice build up that was causing the leak. He also cleaned the internal coils to boost efficiency and tighten a loose freezer handle to make our fridge work like new.. Peterâ s work was excellent and his charge very reasonable. I gladly recommend Peter Refrigerator Repair for any of your Fridge needs. 951-729-0614.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 38,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'E',
        name: 'Erin T.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was flexible with my schedule, communicated regularly, and walked me through his troubleshooting. He was knowledgeable about the appliance and polite. I would recommend his service to others.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 39,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Joanne C.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was on time, friendly, and very knowledgeable. He had to order parts but came back as promised and fixed my Samsung dryer. Very happy with his service. I highly recommend Peter?s appliance.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 40,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'C',
        name: 'Cindy D.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great work ð ð . Will definitely recommend. ð ¯ very pleased. Knowledge-based repair was well worth it.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 41,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'P',
        name: 'Paul S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Very courteous and friendly.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 42,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Michelle M.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Evaluated the issue and had a fast solution. Once replacement parts came, he came back and completed the repairs timely. Professional and quick. Would recommend/refer to a friend.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 43,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'C',
        name: 'Christine M.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was honest. On time. Got our part earlier than expected. Excellent work! Would recommend him to anyone.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 44,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'K',
        name: 'Kimberly U.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was great, I will hire him for all my future projects or repairs.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 45,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Micheal Y.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Quick and efficient. The part was delivered earlier than expected and he was able to installed it asap. Would highly recommend.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 46,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'L',
        name: 'Lisa B.',
        service: 'Install or Replace a Major Electric Applaince',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `I hired Peter to install two major appliances. The install had a few major setbacks, but Peter was able to overcome the manufacturer&#39;s error and install the appliance despite the missing pieces. Peter is kind, courteous, helpful and knowledgeable. I will definitely be using Peter again.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 47,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'R',
        name: 'Randy B.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was quick to reschedule to meet my needs and came over on a weekend. He quickly diagnosed the issue and provided good consultation on repair and/or replacement options.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 48,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'B',
        name: 'Bruce F.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was quick and efficient. Very knowledgeable and diligent in his work. Very honest, courteous and straightforward. He quickly diagnosed the problem and provided good consultation during and after the repair. I highly recommend him.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 49,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jim F.',
        service: 'Install or Replace a Major Gas Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `I purchased a gas cooktop on line. It was a bit too large for the hole in my granite counter top. It took him several hours of grinding and three house calls to get to fit. Install went well after it fit in. Peter was very patient during a struggle to make my mistake workout in the end. Good value for a job well done. If I need any appliance repairs in the future he is my go to guy.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 50,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jim F.',
        service: 'Install or Replace a Major Electric Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `A simple install turned into a major problem but Peter was up to the task. Where others would have walked away he preserved to get the job done.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 51,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'A',
        name: 'Adolfo V.',
        service: 'Repair or Service an Oven or Stovetop',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Gentleman was on time and very courteous.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 52,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'G',
        name: 'Gina S.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter started working on my washing machine repair and noted the problem. Despite the first and second motor not working, on the third attempt he was finally able to get a good motor. Peters Appliance was very patient and explained in detail what was wrong with my washing machine and finally was able to repair it. Highly recommend.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 53,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'June K.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `He worked his heart out to get my dryer vent cleaned as well as the dryer itself. Would recommend!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 54,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'L',
        name: 'Linda C.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `honest, responsibe, reasonable`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 55,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Juan C.',
        service: 'Repair or Service a Oven or Stovetop',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was readily available, at a moments notice, to assess issues that we were having with our dual oven. He provided an exceptional analysis of the issues plaguing our appliance, gave a thorough overview of what would be required to fix the issues, and completed the work in an expedient manner! Peter is an expert in servicing all major appliances in the kitchen and will be coming back to our home to fix other appliances that are bearing some service/repair soon. So, if you are in need of any appliance repairs, Peter is your guy! We were very pleased and grateful for Peterâ s work completed at our home.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 56,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'Jane J.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `his a nice guy and will work with you and is a perfectionist.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 57,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'K',
        name: 'Kevin T.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter is really good at communicating, he made the experience go smoothly.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 58,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Mark K.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        // description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peterâ s Appliance.`,
        description: `Peter was responsive and informative when I first called. We were able to make an appointment when I needed. He kept me up to date about his arrival and arrived on time. Peter found the problem with my dishwasher quickly and repaired it. The price was very fair. I recommend Peter's Appliance.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 59,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'K',
        name: 'Karol T.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Knowledgeable, helpful and professional. We will be calling on him again in the future when we need help with our appliances.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 60,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'John M.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `He clearly explained what was needed to be done before each major step. He explained what the choices were for repair. My clothes dryer is working again, a board was replaced because the relays were not opening leaving the motor running. The motor now runs and everything else now works, and stops when it is suppose to.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 61,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Sarah T.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Scheduled in to come over very quickly. Was friendly, fast and efficient. Would recommend.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 62,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'J',
        name: 'John M.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `He got the stuff repaired. Gave useful advice.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 63,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'M',
        name: 'Mona S.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        // description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn&amp;#39;t feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
        description: `Peter was knowledgeable, courteous, called to say when would arrive and was on time. We are elderly and didn't feel taken advantage of. Had to defrost fridge and he carried all the frozen food to the outdoor freezer for us. Had him look at our washer also, Because it was real old and parts and repair would be costly, his suggestion was to go with getting a new washing machine. We will be using him in the future.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 64,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'R',
        name: 'Richard S.',
        service: 'Repair or Service an Appliance',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `I hired Peter after 2 other repair people did not fix the problem with my motherâ s fridge. Peter was a complete professional and quickly diagnosed the problem and ordered the parts. He communicated every step of the process along the way and things are working like new now. We highly recommend him and will be reaching out if we need services in the future!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 65,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'D',
        name: 'D.j J.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Prompt, friendly, and thorough repair.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 66,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Stephen C.',
        service: 'Repair or Service an oven or Stovetop',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `excellent service and worked with me on price.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 67,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'V',
        name: 'Vanessa G.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was professional and courteous - we have a Viking dishwasher that needed diagnostic and malfunction attention. Peter was thorough in his work and laid out materials to protect the floor, which we appreciated. He took all the time required to find the issue and provide us with an estimate for the work the same day. We&amp;#39;ll be using Peter exclusively for all our Appliance needs.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 68,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'R',
        name: 'Richard B.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Doing a great job.`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 69,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Steve S.',
        service: 'Repair or Service a Clothes Washer or Dryer',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Great customer service !!`,
        // image: 'images/person-1.jpg',
    },
    {
        id: 70,
        star: '<svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#FFD43B" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>',
        rank: '5.0',
        logo: 'S',
        name: 'Sandra D.',
        service: 'Repair or Service a Dishwasher',
        // description: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus fuga laborum sint debitis quasi, eveniet ad vero nemo, dolor quis velit provident at eos iusto autem reiciendis! Asperiores, dicta sit.',
        description: `Peter was professional, courteous and knowledgeable. He promptly repaired our KitchenAid dishwasher by diagnosing the problem, ordering the correct parts, and getting us up and running again. We would definitely hire Peter again in the future. It was a pleasure to work with him.`,
        // image: 'images/person-1.jpg',
    },
    
    
 ];

 const contentArea = document.querySelector('.testimonials');
 contentArea.innerHTML = '';
 testimonials.forEach((person) => {
    const name = person.name;
    const star = person.star;
    // 👇 Create 5 stars (adjust this if needed)
  const starIcons = new Array(5).fill(star).join('');
    const review = person.description;
    const logo = person.logo;
    // console.log(name);

    const testimonial_container = `
        <div class='title_flex'>
         <p class="logo-review">${logo}</p>
         <p class="testimonial-name">${name}</p>
         </div>
        <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
        <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
        <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
        <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
        <svg class="testimonial-star" xmlns="http://www.w3.org/2000/svg" height="14" width="15.75" viewBox="0 0 576 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#3fa1a8" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/></svg>
        <p class="testimonial-review">${review}</p>
        
        
    `;
    // name.innerText = `${name}`;
    // star.innerText = `${star}`;
    // review.innerText = `${review}`;
    // logo.innerText = `${logo}`;
    contentArea.innerHTML += testimonial_container;
 });
 /* selecting html elements for testimonials */
// document.addEventListener('DOMContentLoaded', () => {
 const name = document.querySelector('.testimonial-name');
 const star = document.querySelector('.star');
 const review = document.querySelector('.testimonial-review');
 const service = document.querySelector('.testimonial-service');
 const logo = document.querySelector('.logo-review');

//  const contentArea = document.querySelector('.testimonials');

// if (name && star && review && service && logo && contentArea) {
//     const testimonials = [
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
// }

//  if (logo.textContent === 'X' || logo.textContent === 'F') {
//     console.log('Hello X');
//  }

//  let currentItem = 0;
//  window.addEventListener('DOMContentLoaded', () => {
//     showTestimonials(currentItem);
//  })

//  currentItem = 0;

 function showTestimonials(person) {
    const item = testimonials[person];
    name.textContent = item.name;
    // service.textContent = item.service;
    review.textContent = item.description;
    logo.textContent = item.logo;
    // const div = document.createElement('div');
    // contentArea.innerHTML = currentItem;
    // div.append(star, review, logo);
    // contentArea.append(div);
    // contentArea.append(name, star, review, logo);
    star.src = item.star;
//     currentItem++;

//      if (currentItem < 0) {
//     currentItem = testimonials.length - 1;
//     showTestimonials(currentItem);
//  }
//     setTimeout(showTestimonials, 3000)
// if (logo.textContent === 'X' || logo.textContent === 'F') {
//     console.log('Hello X');
//  }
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
 }

//  showTestimonials();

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
// setTimeout(next, 2000);
// });


//  next();

//  if (currentItem < 0) {
//     currentItem = testimonials.length - 1;
//     showTestimonials(currentItem);
//  }


//  setTimeout(showTestimonials, 3000)
// const div = document.createElement('div');
//     div.classList.add('popup');



// document.addEventListener('DOMContentLoaded', () => {
//   const name = document.querySelector('.testimonial-name');
//   const star = document.querySelector('.star');
//   const review = document.querySelector('.testimonial-review');
//   const service = document.querySelector('.testimonial-service');
//   const logo = document.querySelector('.logo-review');
//   const contentArea = document.querySelector('.testimonials');

//   // Only run testimonial logic if all key elements are found
//   if (name && review && logo && contentArea) {
//     const testimonials = [
//       {
//         id: 1,
//         star: '★',
//         rank: '5.0',
//         logo: 'X',
//         name: 'Xavier R.',
//         service: 'Install or Repair a Dryer',
//         description: `On point on everything, he was very communicative, he kept me updated. Definitely affordable, I would refer him to anybody else.`,
//       },
//       {
//         id: 2,
//         star: '★',
//         rank: '5.0',
//         logo: 'F',
//         name: 'Frank E.',
//         service: 'Install or Repair a Washer',
//         description: `He is a great guy. Went out of his way to get me a great price on everything.`,
//       },
//     ];

//     let currentItem = 0;

//     function showTestimonials(person) {
//       const item = testimonials[person];
//       name.textContent = item.name;
//       review.textContent = item.description;
//       logo.textContent = item.logo;
//       // Optional: add star rendering logic if needed
//       // star.innerHTML = item.star;
//     }

//     function next() {
//       currentItem++;
//       if (currentItem > testimonials.length - 1) {
//         currentItem = 0;
//         contentArea.innerHTML = currentItem;
//       }

//       showTestimonials(currentItem);
//       setTimeout(next, 4000);
//     }

//     showTestimonials(currentItem); // initial display
//     setTimeout(next, 4000);         // start loop
//   } else {
//     console.log('Testimonials elements not found — skipping testimonial logic.');
//   }
// });
//CTA BUTTON functionality
// const ctaBtn = document.querySelector('.cta-btn');
// const scheduleDiv = document.querySelector('.schedule-header');
// const popup = document.querySelector('.popup');
// const closebtn = document.querySelector('.close')
// const closebtn = document.querySelector('.close');

// ctaBtn.addEventListener('click', () => {
//     popup.style.display = 'block';

// })

// closebtn.addEventListener('click', () => {
//     // popup.style.display = 'none';
//     console.log(popup);
// })

// ctaBtn.addEventListener('click', () => {
//     scheduleDiv.appendChild(div);

// div.style.display = 'block';

//     const locationDiv = document.createElement('div');
//     locationDiv.setAttribute('id', 'location');
//     // var newSvg = document.getElementById('location');
//     // newSvg.outerHTML += '<svg xmlns="http://www.w3.org/2000/svg" height="14" width="10.5" viewBox="0 0 384 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#e60f24" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>';
// //     var newSvg = document.getElementById('location');
// // newSvg.outerHTML += '<svg xmlns="http://www.w3.org/2000/svg" height="14" width="10.5" viewBox="0 0 384 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#e60f24" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>';
//     // locationDiv.append(newSvg);

//     const imgDiv = document.createElement('img');
//     imgDiv.classList.add('popup-img');
//     imgDiv.src = "images/Absolute_Appliances-removebg-preview.png";
//     // div.append(imgDiv);

//     const closeBtn = document.createElement('p');
//     // closeBtn.textContent = '&times;';
//     // closeBtn.innerHTML = '<span class="close-button">&times;</span>'
//     closeBtn.textContent = 'x';
//     closeBtn.classList.add('close');
//     closeBtn.style.color = 'rgb(0, 0, 0)';
//     // div.append(closeBtn)
//     // //close btn functionality
//     // const close = document.querySelector('.close');
//     // console.log(close);

//     closeBtn.addEventListener('click', () => {
//         div.style.display = 'none';
//     })

//     const popupDiv = document.createElement('div');
//     // const popupDiv = document.querySelector('.popupDiv-flex')
//     // popupDiv.classList.add('popupDiv-flex');
//     popupDiv.append(imgDiv, closeBtn);
//     div.append(popupDiv);



//     //close btn functionality
//     // const close = document.querySelector('.close-button');
//     // // console.log(close);
//     // close.addEventListener('click', () => {
//     //     div.style.display = 'none';
//     //     // close.style.pointer = 'cursor';
//     //     // console.log('Hello');
//     // })

//     const locationTitle = document.createElement('p');
//     locationTitle.classList.add('location-title');
//     locationTitle.style.color = 'rgb(0, 0, 0)';
//     locationTitle.textContent = "Tell us where you're located";
//     div.append(locationTitle);

//     const zip = document.createElement('p');
//     zip.classList.add('zip');
//     zip.textContent = 'Zip/Postal Code'
//     zip.style.color = 'rgb(0, 0, 0)';
//     div.append(zip);

//     const input = document.createElement('input');
//     input.classList.add('input');
//     input.setAttribute('placeholder', 'address here')
//     // p.textContent = 'put in your address'
//     const scheduleBtn = document.createElement('button');
//     scheduleBtn.classList.add('schedule-btn');
//     scheduleBtn.textContent = "GO"
//     // div.append(scheduleBtn);
    
//     const addressDiv = document.createElement('div');
//     addressDiv.classList.add('addressDiv');
//     addressDiv.append(input, scheduleBtn);

//     // const svg = document.createElement('svg');
//     // svg.outerHTML += '<svg xmlns="http://www.w3.org/2000/svg" height="14" width="10.5" viewBox="0 0 384 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#e60f24" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>';
//     // locationDiv.classList.add('location-marker');
//     // locationDiv.append(svg);
//     // div.append(p)
//     div.append(addressDiv);
//     // div.append(input)
//     div.append(locationDiv);

// //     var newSvg = document.getElementById('myDiv');
// // newSvg.outerHTML += '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;z-index:10;margin:0;padding:0;top:0em;left:0.5em" onclick="go()" width="100" height="100"><circle cx="40" cy="40" r="40" stroke="red" stroke-width="4" fill="blue" /></svg>';
// // div.append(newSvg);
// // const locationDiv = document.createElement('div');
// //     locationDiv.setAttribute('id', 'location');
// // var newSvg = document.getElementById('myDiv');
// var newSvg = document.getElementById('location');
// // newSvg.classList.add('location-marker');
// newSvg.outerHTML += '<svg class="location-marker" xmlns="http://www.w3.org/2000/svg" height="14" width="10.5" viewBox="0 0 384 512"><!--!Font Awesome Free 6.6.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path fill="#e60f24" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>';
// div.append(newSvg);

// // div.append(p)
// //     div.append(input)
// //     div.append(locationDiv);

// });

// const close = document.querySelector('.close');
//     console.log(close);
//     close.addEventListener('click', () => {
//         div.style.display = 'none';
//         // close.style.pointer = 'cursor';
//         console.log('Hello');
//     })
// closebtn.addEventListener('click', () => {
//     // popup.style.display = 'none'
//     console.log('Hello');
// })
// closeBtn.addEventListener('click', (event) => {
//     const div1 = event.target;
//     if (div1) {
//         div.style.display = 'none';
//     } else {
//     div.style.display = 'block';
//     // close.style.pointer = 'cursor';
//     console.log('Hello');
//     }
// })
