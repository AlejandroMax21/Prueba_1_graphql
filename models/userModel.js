const  users =[
    {id: '1', name:'Alice', age:30, email:'i@gmail.com'},
    {id:'2', name: 'Bob', age:25, email:''}
];

function getAll(){
    return users;
}

function getById(id){
    return users.find(user => user.id === id) || null;
}

function create(name, email,age){
    const newUser={
        id:(users.length+1).toString(),
        name:name,
        age:age,
        email:email,
    }
    users.push(newUser);
    return newUser;
}

module.exports={
    getAll,
    getById,
    create
} 