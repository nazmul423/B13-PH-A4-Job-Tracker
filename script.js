let interviewList = [];
let rejectedList = []
let currentStatus = 'all'

let total = document.getElementById('total');
let interviewCount = document.getElementById('interviewCount')
let rejectedCount = document.getElementById('rejectedCount');

const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section')


function calculateCount() {
    total.innerText = allCardSection.children.length //3
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
}

calculateCount()

// step 1;
function toggleStyle(id) {
    // adding gray bg for all
    allFilterBtn.classList.add('bg-gray-300', 'text-black')
    interviewFilterBtn.classList.add('bg-gray-300', 'text-black')
    rejectedFilterBtn.classList.add('bg-gray-300', 'text-black')

    // if any button has black then remove
    allFilterBtn.classList.remove('bg-black', 'text-white')
    interviewFilterBtn.classList.remove('bg-black', 'text-white')
    rejectedFilterBtn.classList.remove('bg-black', 'text-white')

    // console.log(id);
    const selected = document.getElementById(id)//this is the button that clicked for filter

    currentStatus = id
    console.log(currentStatus);
    // console.log(selected);

    // adding black bg for current button
    selected.classList.remove('bg-gray-300', 'text-black')
    selected.classList.add('bg-black', 'text-white')
    // step 1 finish

    // show and hidden particular section
    // step 4 start
    // filtering while clicking the filter button (All, Thriving, Struggling)
    if (id == 'interview-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderInterview()
    } else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden')
    } else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderRejected()
    }
}


// step 2 delegation
mainContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('interview-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const companyName = parenNode.querySelector('.companyName').innerText
        const jobTitle = parenNode.querySelector('.jobTitle').innerText
        const light = parenNode.querySelector('.light').innerText
        const status = parenNode.querySelector('.status').innerText
        const notes = parenNode.querySelector('.notes').innerText

        parenNode.querySelector('.status').innerText = 'Interview'

        const cardInfo = {
            companyName,
            jobTitle,
            light,
            status: 'Interview',
            notes
        }

        const companyNameExist = interviewList.find(item => item.companyName == cardInfo.companyName)

        if (!companyNameExist) {
            interviewList.push(cardInfo)
        }

        // step 2 finish
        // removing the plant from struggling list
        rejectedList = rejectedList.filter(item => item.companyName != cardInfo.companyName)

        // after remove rerender the html
        if (currentStatus == 'rejected-filter-btn') {
            renderRejected()
        }

        calculateCount()


    } else if (event.target.classList.contains('rejected-btn')) {
        const parenNode = event.target.parentNode.parentNode;

        const companyName = parenNode.querySelector('.companyName').innerText
        const jobTitle = parenNode.querySelector('.jobTitle').innerText
        const light = parenNode.querySelector('.light').innerText
        const status = parenNode.querySelector('.status').innerText
        const notes = parenNode.querySelector('.notes').innerText

        parenNode.querySelector('.status').innerText = 'Rejected'

        const cardInfo = {
            companyName,
            jobTitle,
            light,
            status: 'Rejected',
            notes
        }

        const companyNameExist = rejectedList.find(item => item.companyName == cardInfo.companyName)

        if (!companyNameExist) {
            rejectedList.push(cardInfo)
        }

        // removing the plant from thriving list
        interviewList = interviewList.filter(item => item.companyName != cardInfo.companyName)

        // console.log(thrivingList);

        // after remove rerender the html
        if (currentStatus == "interview-filter-btn") {
            renderInterview();
        }
        calculateCount()

    }

    else if (event.target.classList.contains('delete-btn')) {

        const parentNode = event.target.closest('.card');

        const companyName = parentNode.querySelector('.companyName').innerText;

        // remove from interview list
        interviewList = interviewList.filter(item => item.companyName !== companyName);

        // remove from rejected list
        rejectedList = rejectedList.filter(item => item.companyName !== companyName);


        parentNode.remove();


        if (currentStatus === 'interview-filter-btn') {
            renderInterview();
        }
        else if (currentStatus === 'rejected-filter-btn') {
            renderRejected();
        }

        calculateCount();

    }


});

// step 3  html file create
function renderInterview() {
    // make the filterSection empty every time
    filterSection.innerHTML = ''

    // crating innerHtml
    for (let interview of interviewList) {
        console.log(interview);

        let div = document.createElement('div');
        div.className = 'card flex justify-between border border-gray-200 p-8 rounded-lg'
        div.innerHTML = `
                <!-- main part 1 -->
                <div class="space-y-6">

                    <!-- part 1 -->
                    <div>
                        <p class="companyName text-4xl font-semibold pb-2">${interview.companyName}</p>
                        <p class="jobTitle">${interview.jobTitle}</p>
                    </div>

                    <!-- part 2 -->
                    <div class="space-y-5">
                        <p class="light">${interview.light}</p>
                    </div>


                    <!-- part 3 -->
                    <div class="space-y-4">
                        <p class="status bg-[#002C5C] text-center text-white w-[113px] px-3 py-2 rounded-lg transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105">${interview.status}</p>
                        <p class="notes">${interview.notes}</p>
                    </div>

                    <!-- Part-4 Button -->
                    
                     <div class="space-y-6">
                        <button
                            class="interview-btn border border-green-500 text-green-500 px-4 py-2 rounded-lg font-semibold transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105 cursor-pointer">INTERVIEW</button>
                        <button
                            class="rejected-btn border border-red-500 text-red-500 px-4 py-2 rounded-lg font-semibold transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105 cursor-pointer">REJECTED</button>
                    </div>

                </div>

                <!-- main part 2 -->
                <div>
                   <button class="delete-btn w-[113px] bg-[#002C5C] text-white px-4 py-2 rounded-lg transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-white hover:scale-105 cursor-pointer">Delete</button>
                </div>
            </div>
        `

        filterSection.appendChild(div)
    }

}

function renderRejected() {
    // make the filterSection empty every time
    filterSection.innerHTML = ''
    // crating innerHtml
    for (let rejected of rejectedList) {

        let div = document.createElement('div');
        div.className = 'card flex justify-between border border-gray-200 p-8 rounded-lg"'
        div.innerHTML = `
                      <!-- main part 1 -->
                <div class="space-y-6">

                    <!-- part 1 -->
                    <div>
                        <p class="companyName text-4xl font-semibold pb-2">${rejected.companyName}</p>
                        <p class="jobTitle">${rejected.jobTitle}</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light">${rejected.light}</p>
                    </div>


                    <!-- part 3 -->
                    <div class="space-y-4">
                        <p class="status bg-[#002C5C] text-center text-white w-[113px] px-3 py-2 rounded-lg transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105">Not Applied</p>
                        <p class="notes">${rejected.notes}</p>
                    </div>

                    <!-- Part-4 Button -->
                     <div class="space-y-6">
                        <button
                            class="interview-btn border border-green-500 text-green-500 px-4 py-2 rounded-lg font-semibold transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105 cursor-pointer">INTERVIEW</button>
                        <button
                            class="rejected-btn border border-red-500 text-red-500 px-4 py-2 rounded-lg font-semibold transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-green hover:scale-105 cursor-pointer">REJECTED</button>
                    </div>

                </div>

                <!-- main part 2 -->
                <div>
                   <button class="delete-btn w-[113px] bg-[#002C5C] text-white px-4 py-2 rounded-lg transition-all duration-200 
                      hover:bg-[#002C5C] hover:text-white hover:scale-105 cursor-pointer">Delete</button>
                </div>
            </div>
        `
        filterSection.appendChild(div)
    }

}