
function addTask(){
    const newTask=document.createElement('li');
    const taskList=document.getElementById('taskList');
    taskList.appendChild(newTask);
    newTask.textContent=document.getElementById('inputTask').value
    document.getElementById('inputTask').value="";
    
    
    deleteTask(newTask);


}
function deleteTask(newTasky){
    const deleteBtn=document.createElement('button');
    deleteBtn.textContent="Delete";
    newTasky.appendChild(deleteBtn);
    deleteBtn.onclick=function(){
        newTasky.remove()   //remove method removes
    }
}