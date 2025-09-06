let notes=[]

function openNoteDialog(){
    const dialog=document.getElementById('noteDialog');
    const titleInput=document.getElementById('noteTitle');
    const contentInput=document.getElementById('noteContent');
    dialog.showModal()
    // titleInput.focus()

}

function closeNoteDialog(){
    const dialog=document.getElementById('noteDialog');
    dialog.close()

}

//Fermer la boîte de dialogue quand on appuie à l'extérieur 

document.addEventListener('DOMContentLoaded',function(){


    document.getElementById('noteDialog').addEventListener('click',function(event){
        if(event.target === this){
            closeNoteDialog()
        }
    })
})
