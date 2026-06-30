function openChat(product, farmer, price){

    chatThread.innerHTML = `
        <div class="chat-message farmer">
            <strong>${farmer}</strong>
            <p>
                <b>Product:</b> ${product}<br>
                <b>Price:</b> ${price}<br><br>
                Hello! How can I help you?
            </p>
        </div>
    `;

    location.href="#chat";

}

const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatThread = document.querySelector("#chatThread");