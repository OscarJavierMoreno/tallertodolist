//--------- CAPTANDO ELEMENTOS ---------
//Captando el contador de las tareas pendientes
const totalTask = document.getElementById("totalTask");

//Captando el contador de las tareas completadas
const completedTasks = document.getElementById("completedTask");

//Captando el boton principal
const buttonAddTask = document.getElementById("buttonAddTask");

//Captando el input del texto de la tarea
const inputTask = document.getElementById("inputTask");

//Captando el mensaje de error
const errorMessage = document.getElementById("errorMessage");

//Captando el listado de tareas
const taskList = document.getElementById("taskList");

//Capatando la categoria de la tarea
const categorySelect = document.getElementById("categorySelect");

//Captando el contedor del boton eliminar todas las tareas hechas
const showDeleteTask = document.getElementById("showDeleteTask");

//Captando el boton de limpiar todas las tareas
const buttonCleanTasks = document.getElementById("buttonCleanTasks");

//Captando el titulo decorativo para el listado de tareas
const taskListTitle = document.getElementById("taskListTitle");

//Captando el contenedor para agregar una nueva categoria
const otherCategoryContainer = document.getElementById("otherCategoryContainer");

//Captando el input de esa nueva categoria
const inputNewCategory = document.getElementById("inputNewCategory");

//Captando el boton para agregar una nueva categoria
const buttonAddNewCategory = document.getElementById("buttonAddNewCategory");

//Captando el mensaje de error cuando No hay nada en el input de la nueva categoria
const errorNewCategoryMessage = document.getElementById("errorNewCategoryMessage");

//Captando el selector de emojis de la nueva seccion
const emojiPicker = document.getElementById("emojiPicker");


//--------- INICIALIZANDO VARIABLES ---------

//Inicializando el contador de las tareas pendientes
let earringTasksCounter = 0;

//Inicializando el contador de las tareas completadas
let completedTaskCounter = 0;

//Creando la lista de tareas hechas
let completedTasksList = [];


//--------- FUNCIONAMIENTO ---------

//Funcionamiento del boton Agregar
buttonAddTask.addEventListener('click', () =>
{
    //Verificando que el input de la tarea No esté vacio
    const checkEmptyInputTask = inputTask.value.trim();

    if (checkEmptyInputTask === "")
    {
        errorMessage.style.display = "block";
        return;
    }

    //Agregando la tarea actual
    currentTask();    
});

//Funcion para actualizar las tareas
function currentTask()
{
    errorMessage.style.display = "none";
    
    //Agregando una nueva tarea
    addDataNewTask();

    //Actualizando el contador de las tareas que quedan pendientes
    earringTasksCounter ++;
    updateTaskCounter(totalTask, earringTasksCounter);

    /* Verificando que el boton de limpiar todas las tareas se muestre una sola vez
       asi mismo que el evento se instancie una sola vez */
    if (earringTasksCounter <= 1)
    {
        //Mostrando el titulo decorativo del listado de tareas
        taskListTitle.style.display = "block";

        //Agregando el boton de limpiar todas las tareas
        buttonCleanTaskOperation();
    }       
}

function buttonCleanTaskOperation()
{
    //Mostrando el boton de eliminar todas las tareas
    showDeleteTask.style.display = "flex";
    
    buttonCleanTasks.addEventListener('click', () =>
    {
        cleanCompletedTasks();        
    });
}


//--------- AGREGANDO TAREA Y MOSTRANDO LA INFORMACION ---------

//Creando y agregando una nueva tarea
function addDataNewTask()
{
    //Creando el contenedor principal de la tarea
    const newTaskContainer = document.createElement("li"); //Creando un <li>
    newTaskContainer.className = "task-list__item"; //Poniendole la clase CSS

    //Creando el elemento que va a contener la informacion
    const informationTextTask = document.createElement("span");

    //Mostrando el emoji como la tarea digitada
    showInformation(newTaskContainer, informationTextTask);

    //Agregando los botones de "Hecha", "Urgente" y "Borrar"
    buttonsRight(newTaskContainer, informationTextTask);    

    //Agrengando la tarea a la lista
    taskList.appendChild(newTaskContainer);

    //Limpiando el input de lo que escribió el usuario
    inputTask.value = "";
}

//Mostrando la informacion 
function showInformation(newTaskContainer, informationTextTask)
{
    //Captando los datos del usuario
    const userText = inputTask.value;
    const emojiCategory = categorySelect.value; //Captando el emoji 

    //Mostrando la informacion de la tarea
    informationTextTask.className = "task-list__information-user";
    informationTextTask.textContent = emojiCategory + " " + userText;

    newTaskContainer.appendChild(informationTextTask);
}

//--------- EVENTOS Y FUNCIONAMIENTO DE LOS BOTONES DE LA DERECHA ---------

//Creando los botones de la derecha
function buttonsRight(newTaskContainer, informationTextTask)
{
    //Creando el contenedor de los botones
    const buttonsContainer = document.createElement("div");
    buttonsContainer.className = "task-list__buttons-container";

    //Instanciando los botones
    const btnDone = document.createElement("button");
    const btnUrgent = document.createElement("button");
    const btnDelete = document.createElement("button");

    //Boton para marcar que fue realizada la tarea
    buttonCreator(btnDone, "✅ Hecha");

    //Boton urgente    
    buttonCreator(btnUrgent, "🔥 Urgente");

    //Botón para eliminar la tarea    
    buttonCreator(btnDelete, "🗑️");

    //Agregando los eventos de los botones
    buttonsRightOperations(btnDone, btnUrgent, btnDelete, informationTextTask, newTaskContainer);

    //Agregando los botones al contendor padre "div"
    buttonsContainer.appendChild(btnDone);
    buttonsContainer.appendChild(btnUrgent);
    buttonsContainer.appendChild(btnDelete);     

    //Agregando el contenedor padre al "li"
    newTaskContainer.appendChild(buttonsContainer);
}

//Creandor de los botones
function buttonCreator(buttonName, buttonText)
{
    buttonName.className = "task-list__button btn-hover";
    buttonName.textContent = buttonText;
}

//Agregando el funcionamiento de los botones
function buttonsRightOperations(btnDone, btnUrgent, btnDelete, informationTextTask, newTaskContainer)
{
    //Boton "Hecha"
    btnDone.addEventListener('click', () =>
    {
        //Agregando la clase que contiene los estilos para tachar el texto
        informationTextTask.classList.toggle("task-list__task-completed"); 
        switchCompletedTask(newTaskContainer, btnDone);

        //Habilitando y desabilitando el boton de "Urgente"
        btnUrgent.disabled = !btnUrgent.disabled;

        /* En caso de que se cliquee el boton "Hecha" y el boton "Urgente"
           Y se tengan los estilos del boton modo urgente, se resetea */ 
        if (btnUrgent.textContent === "❌ NO Urgente")
        {
            changeStyles(newTaskContainer, btnUrgent, "", "🔥 Urgente", "");
        }
    });

    //Boton urgente
    btnUrgent.addEventListener('click', () =>
    {
        //Si el boton está en "Urgente" cambia el estilo
        if (btnUrgent.textContent === "🔥 Urgente")
        {
            changeStyles(newTaskContainer, btnUrgent, "#ff4343", "❌ NO Urgente", "#5c5c5c");
        }

        //Si el boton deja de ser urgente, reestablecemos en boton como estaba antes
        else
        {
            changeStyles(newTaskContainer, btnUrgent, "", "🔥 Urgente", "");
        }
    });
    
    //Boton eliminar tarea
    btnDelete.addEventListener('click', () =>
    {
        if (confirm("¿Seguro que quieres eliminar esta tarea?"))
        {
            //Actualizando los contadores
            updateDeleteTasksCounters();

            //Eliminando la tarea
            newTaskContainer.remove();

            /* Como esa tarea ya fue eliminada entonces tambien se necesita
               eliminar de la lista para evitar conflictos */
            completedTasksList = completedTasksList.filter(task => task !== newTaskContainer);
        }
    });
}

/* Funcion para incrementar y decrementar el contador en base a si está 
   el boton "Hecha" seleccionado */
function switchCompletedTask(newTaskContainer, btnDone)
{
    /* Verificando, si el boton tiene el texto "hecha", se tacha el texto
    se aumenta el contador, de lo contario se decrementa */
    if (btnDone.textContent === "✅ Hecha")
    {
        completedTaskCounter ++;
        updateTaskCounter(completedTasks, completedTaskCounter);
        changeStyles(newTaskContainer, btnDone, "#828282", "❌ NO Hecha", "#5c5c5c");
        
        //Agregando la tarea realizada a una lista
        completedTasksList.push(newTaskContainer);
    }

    else
    {
        completedTaskCounter --;
        updateTaskCounter(completedTasks, completedTaskCounter);
        changeStyles(newTaskContainer, btnDone, "", "✅ Hecha", "");

        //Quitando la tarea realizada de la lista
        completedTasksList = completedTasksList.filter(task => task !== newTaskContainer);
    }
}

//Para actualizar los contadores cuando se borre una tarea
function updateDeleteTasksCounters()
{
    earringTasksCounter --;
    completedTaskCounter --;

    updateTaskCounter(totalTask, earringTasksCounter);            
    updateTaskCounter(completedTasks, completedTaskCounter); 

    //Quitando el boton el boton de agregar cuando las tareas pendientes llegan a cero
    deleteBtnCleanTasksAndTitle();
}

//Para cambiar el estilo del boton y el fondo del contenedor de la tarea
function changeStyles(newTask, btnDone, colorBackG1, textButton, colorBackG2)
{
    //Haciendo que el color del fondo de la tarea se vuelva mas oscuro
    newTask.style.backgroundColor = colorBackG1;

    /* Cambiando el texto del boton por el usuario quiere volver
        otra vez a dejar la tarea pendiente por hacer */
    btnDone.textContent = textButton;

    //Haciendo que el color del fondo del boton tambien se vuelva oscuro
    btnDone.style.backgroundColor = colorBackG2;
}


//--------- FUNCIONAMIENTO LIMPIAR TAREAS COMPLETADAS ---------

//Funcion para eliminar todas las tareas hechas
function cleanCompletedTasks()
{
    //Verificando si la lista de tareas hechas tiene almenos un elemento
    if (completedTasksList.length <= 0) return;

    //Verificando que el usuario haya confirmado que quiere eliminar todas las tareas hechas
    const checkCleanTasks = 
    confirm(`¿Seguro que quieres eliminar ${completedTasksList.length} tareas completadas?`);
    
    if (!checkCleanTasks) return;
    
    for (let i = 0; i < completedTasksList.length; i ++)
    {
        completedTasksList[i].remove();
        earringTasksCounter --;              
    }

    //Vaciando la lista de las tareas completadas
    completedTasksList = [];

    //Reiniciando el contador de las tareas completadas
    completedTaskCounter = 0;

    //Actualizando los contadores
    updateTaskCounter(totalTask, earringTasksCounter);            
    updateTaskCounter(completedTasks, completedTaskCounter);

    //Quitando el boton el boton de agregar cuando las tareas pendientes llegan a cero
    deleteBtnCleanTasksAndTitle();
}

//--------- ACTUALIZADORES DE CONTADORES ---------

//Para actualizar el contador de las tareas 
function updateTaskCounter(task, counter)
{
    //Verificando que el contador sea mayor a cero
    if (counter >= 0)
    {
        task.textContent = counter;
    }    
}

function deleteBtnCleanTasksAndTitle()
{
    //Quitando el boton el boton de agregar cuando las tareas pendientes llegan a cero
    if (earringTasksCounter === 0)
    {        
        showDeleteTask.style.display = "none";

        //Reseteando el contador de las tareas completadas
        completedTaskCounter = 0;

        //Eliminando el titulo decorativo
        taskListTitle.style.display = "none";
    }
}


//--------- AGREGAR UNA NUEVA CATEGORIA ---------

//Evento para mostrar el cuadro para agregar una nueva categoria
categorySelect.addEventListener('change', () =>
{
    otherCategoryContainer.style.display = categorySelect.value === "⭐"
    ? "flex"
    : "none";    
});

//Evento para guardar esa nueva categoria
buttonAddNewCategory.addEventListener('click', () =>
{
    //Verificando que el input de la tarea No esté vacio
    const checkEmptyInputNewCategory = inputNewCategory.value.trim().toUpperCase();

    if (checkEmptyInputNewCategory === "")
    {
        errorNewCategoryMessage.style.display = "block";
        return;
    }

    //Captando la informacion del usuario
    const emojiUser = emojiPicker.value;
    const newCategory = document.createElement("option");

    newCategory.value = emojiUser;
    newCategory.textContent = `${emojiUser} ${checkEmptyInputNewCategory}`;

    /* Como NO queremos que se inserte despues de "otra..." con este codigo
       se va a insertar antes */
    categorySelect.insertBefore(newCategory, categorySelect.lastElementChild);

    //Seleccionando ese nuevo elemento
    categorySelect.value = emojiUser;

    //Limpiando los valores
    inputNewCategory.value = "";
    otherCategoryContainer.style.display = "none";
    errorNewCategoryMessage.style.display = "none";
});