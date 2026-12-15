// Elements
const notesContainer = document.querySelector("#notes-container")

const noteInput = document.querySelector("#note-content")

const addNoteBtn = document.querySelector(".add-note")

const seacrhInput = document.querySelector("#search-input")

// Functions

// Show notes function
function showNotes() {

    cleanNotes()

    getNotes().forEach((note) => {
        const noteElement = createNote(note.id, note.content, note.fixed)

        notesContainer.appendChild(noteElement)
    })

}

// Clean notes function
function cleanNotes() {

    notesContainer.replaceChildren()

}

// Add notes function
function addNote() {

    const notes = getNotes()

    // Note object
    const noteObject = {
        id: generateId(),
        content: noteInput.value,
        fixed: false,
    }

    const noteElement = createNote(noteObject.id, noteObject.content, noteObject.fixed)

    notesContainer.appendChild(noteElement)

    notes.push(noteObject)

    saveNotes(notes)

    noteInput.value = ""
}

// Generate Id function
function generateId() {
    return Math.floor(Math.random() * 5000)
}

// Create notes function
function createNote(id, content, fixed) {

    // Div
    const element = document.createElement("div")
    element.classList.add("note")


    // Textarea
    const textarea = document.createElement("textarea")
    textarea.value = content
    textarea.placeholder = "O que deseja anotar?"

    element.appendChild(textarea)

    // Pin icon
    const pinIcon = document.createElement("i")
    pinIcon.classList.add(...["bi", "bi-pin"])
    element.appendChild(pinIcon)

    // Delete icon
    const deleteIcon = document.createElement("i")
    deleteIcon.classList.add(...["bi", "bi-x-lg"])
    element.appendChild(deleteIcon)

    // Duplicate icon
    const duplicateIcon = document.createElement("i")
    duplicateIcon.classList.add(...["bi", "bi-file-earmark-plus"])
    element.appendChild(duplicateIcon)


    // Element events

    // Bi-pin icon event
    element.querySelector(".bi-pin").addEventListener("click", () => toggleFixNote(id))

    // Bi-x-lg icon event
    element.querySelector(".bi-x-lg").addEventListener("click", () => {
        deleteNote(id, element)
    })

    // Bi-file-earmark-plus icon event
    element.querySelector(".bi-file-earmark-plus").addEventListener("click", () => {

        copyNote(id)

    })

    // Textarea event for updating note content
    element.querySelector("textarea").addEventListener("keyup", (e) => {

        const noteContent = e.target.value

        updateNote(id, noteContent)

    })

    if (fixed) {
        element.classList.add("fixed")
    }

    return element
}

// toggleFixNote function
function toggleFixNote(id) {

    const notes = getNotes()

    const targetNote = notes.filter((note) => note.id === id)[0]

    targetNote.fixed = !targetNote.fixed

    saveNotes(notes)

    showNotes()
}

// deleteNote function
function deleteNote(id, element) {

    const notes = getNotes().filter((note) => note.id !== id)

    saveNotes(notes)

    notesContainer.removeChild(element)

}

// copyNote function
function copyNote(id) {

    const notes = getNotes()

    const targetNote = notes.filter((note) => note.id === id)[0]

    const noteObject = {
        id: generateId(),
        content: targetNote.content,
        fixed: false,
    }

    const noteElement = createNote(noteObject.id, noteObject.content, noteObject.fixed)

    notesContainer.appendChild(noteElement)

    notes.push(noteObject)

    saveNotes(notes)
}

// updateNote function
function updateNote(id, newContent) {

    const notes = getNotes()

    const targetNote = notes.filter((note) => note.id === id)[0]

    targetNote.content = newContent

    saveNotes(notes)

}

// searchNotes function
function searchNotes(search) {

    const searchResults = getNotes().filter((note) => {
        return note.content.includes(search)
    })

    if (search !== "") {

        cleanNotes()

        searchResults.forEach((note) => {
            const noteElement = createNote(note.id, note.content)

            notesContainer.appendChild(noteElement)
        })

        return
    }

    cleanNotes()

    showNotes()
}

// Local storage
function getNotes() {

    const notes = JSON.parse(localStorage.getItem("notes") || "[]")

    const orderedNotes = notes.sort((a, b) => (a.fixed > b.fixed ? -1 : 1))

    return orderedNotes
}

// Save notes function (local storage)
function saveNotes(notes) {

    localStorage.setItem("notes", JSON.stringify(notes))

}

// Events
addNoteBtn.addEventListener("click", () => addNote())

seacrhInput.addEventListener("keyup", (e) => {

    const search = e.target.value

    searchNotes(search)

})

// Keyup enter event
noteInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        addNote()
    }

})



// Initialization
showNotes()