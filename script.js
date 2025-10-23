const input=document.getElementById('newItemInput');
const addBtn=document.getElementById('addItemBtn');
const list=document.getElementById('itemsList');

function addItem(){
  const v=input.value.trim();
  if(!v) return;
  const li=document.createElement('li');
  const text=document.createElement('span');
  text.textContent=v;
  const done=document.createElement('button');
  done.className='completeBtn material-icons';
  done.textContent='done';
  done.addEventListener('click',()=>li.classList.toggle('completed'));
  const del=document.createElement('button');
  del.className='deleteBtn material-icons';
  del.textContent='delete';
  del.addEventListener('click',()=>li.remove());
  li.append(text,done,del);
  list.append(li);
  input.value='';
}

addBtn.addEventListener('click',addItem);
