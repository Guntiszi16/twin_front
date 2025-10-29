# Control chat width on Web
In file  
`web/tailwind.config.js`  
Changing this parameter from 20% to a number within 0-40% will change the chat area width:  
`"HORIZONTAL_MARGIN": "20%",`  

# UI components with the same ID
To allow/disallow UI components with the same message ID to be sent, comment/uncomment this code  
in `shared/chat/useMessageStore.ts`  
    if (seenIds.has(id)) {  
        console.warn("Message with id ${id} already exists");  
        return;  
    }  
