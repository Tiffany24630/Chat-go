const ul = document.getElementById('messages')
const input = document.getElementById('message-input') 
const sendBtn = document.getElementById('send')

const LENGTH_LIMIT = 140

function isImage(url){
    return (url.match(/\.(jpeg|jpg|gif|png)$/i) != null)
}

function isLink(url){
    return (url.match(/(https?:\/\/[^\s]+)/g) != null)
}

function createPreview(text, li){
    const words = text.split(" ")

    words.forEach(word => {
        if (isImage(word)){
            const img = document.createElement('img')
            img.src = word
            img.style.maxWidth = '200px'
            img.style.display = 'block'
            img.style.marginTop = '10px'
            li.appendChild(img)

        } else if (isLink(word)){
            const link = document.createElement('a')
            link.href = word
            link.target = '_blank'
            link.textContent = word
            link.style.display = 'block'
            link.style.marginTop = '10px'
            li.appendChild(link)
        }

    })
}

const getMessages = async () => {
    const prevScroll = ul.scrollTop
    const prevHeight = ul.scrollHeight
    const messages = await fetch('/api/messages').then(res => res.json())

    ul.innerHTML = ''
        
    for (let i = 0; i < messages.length; i++) {
        const message = messages[i]
        const li = document.createElement('li')

        li.innerHTML = `<strong>${message.user}:</strong> ${message.text}`
        createPreview(message.text, li)
        ul.appendChild(li)
    }
    const newHeight = ul.scrollHeight
    ul.scrollTop = prevScroll + (newHeight - prevHeight)
}

const sendMessageCo = async (text) => {
    await fetch('/api/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            user: 'tiffany',
            text: text,
        })
    })
}

const sendMessage = async () => {
    const text = input.value.trim()

    if (text === '') return

    if (text.length > LENGTH_LIMIT){
        alert("Maximum 140 characters allowed")
        return
    }
    await sendMessageCo(text)
    input.value = ''
    getMessages()
}

sendBtn.addEventListener('click', sendMessage)

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey){
        e.preventDefault()
        sendMessage()
    }
})

setInterval(() => {
    getMessages()
}, 1000)

getMessages()