
import 'antd/dist/antd.css';
import './App.css';
import { Button, Input, message, Table,Alert, DatePicker,Spin, Progress, Tag, Radio, Modal, Switch,Space} from 'antd';
import { useEffect, useState } from 'react';
import {CheckOutlined, CloseOutlined, DeleteOutlined, EditOutlined, PoweroffOutlined} from '@ant-design/icons' 
import { UserOutlined } from '@ant-design/icons';
import {Select} from 'antd'
import {Form} from 'antd' 
import Checkbox from 'antd/es/checkbox/Checkbox';
function App() { 
  const[Loading,setLoading] = useState(false)
  // const onButtonClick = (e) =>{
  //       console.log("Button Clicked")
  //       setLoading(true)
  //       setTimeout(() => {
  //         setLoading(false)
  //       },2000);
  // }

//   const fruits = ["Banana","Cherry","Orange","Mango"];
//  const options = fruits.map((fruit) => ({
//                 value:fruit,
//                 label:fruit,
//        }));



const[showAlert,setshowAlert] = useState(false)


 const onFinish = (e) =>{

    console.log(e) ;
      const isError = e.username !== "admin";
    setTimeout(() => {
      // message.success('Login Success')  
   if(!isError){
    setshowAlert(false)
    form.resetFields(); // clearing the inputs
    }else{
        setshowAlert(true)
    }
    }, 2000);
   
 };



// Clearing the input fields on submit 
const[form] = Form.useForm();

const data = [
    {
      name: "A",
      age:10 ,
      address: 'Address 1',
      key: 1
    },

     {
      name: "B",
      age:20 ,
      address: 'Address 2',
      key: 2
    },

     {
      name: "C",
      age:30 ,
      address: 'Address 3',
      key: 3
    }
    
]
 // We can customize each row using render
// const columns = [
//     {
//       title:"Name",
//       dataIndex: "name",
//       key:"key",
//       render: name =>{
//         return <a>{name}</a>
//       } 
//     },
    
//     {
//       title:"Age",
//       dataIndex: "age",
//       key:"key",
//       sorter: (a,b) => a.age - b.age 
//     }
//     ,

//     {
//       title:"Address",
//       dataIndex: "address",
//       key:"key"
//     } ,

//     {
//       title:"Graduated?",
//       key:"key",
//       render: payload =>{
//         return <p>{payload.age > 20 ?'True':'False'}</p>
//       }
//     }

// ]

// const columns = [
//  {
//    key:"1",
//    title:"ID",
//    dataIndex:'id',
//    sorter:(a,b) => a.id - b.id
//   },
//   {
//    key:"2",
//    title:"User ID",
//    dataIndex:'userId',
//    sorter: (a,b) =>{
//      return a.userId > b.userId
//    }
//   },
//   {
//    key:"1",
//    title:"Status",
//    dataIndex:'completed',
//    render:(completed) =>{
//       return <p>{completed?'Completed':'In Progress'}</p>
//    },
//    filters: [
//       {text:'Complete', value:true},
//       {text:'In Progress', value:false}
//    ],
//    onFilter:(value,record) =>{
//       return record.completed===value
//    } 

//   }

// ]

// const columns = [
  
//   {
//     title:'Student ID',
//     dataIndex:'id'
//   },
//  {
//     title:'Student Name',
//     dataIndex:'name'
//   },

//   {
//     title:'Student Grade',
//     dataIndex:'grade',
//     render:(tag) =>{
//       const color = tag.includes('A')?'Green':tag.includes('B')?'blue':'red'
//        return <Tag color={color} key={tag}>{tag}</Tag>
//     }
//   },
//   {
//     title:'Actions',
//     dataIndex:'actions',
//     render:(record) =>{
//       return <>
//       <EditOutlined></EditOutlined>
//       <DeleteOutlined></DeleteOutlined>
      
//       </>
//     }
//   }
 


// ] 


// const dataSource = [

//    {
//       key:'1',
//       id:1,
//       name:'Student Name 1',
//       grade:'A+'
//    },
//       {
//       key:'2',
//       id:2,
//       name:'Student Name 2',
//       grade:'A'
//    },
//       {
//       key:'3',
//       id:3,
//       name:'Student Name 3',
//       grade:'B'
//    },


//    {
//       key:'4',
//       id:4,
//       name:'Student Name 4',
//       grade:'C'
//    },
//    {
//      key:'5',
//      id:5,
//      name:'Student Name 5',
//      grade:'D'
//    }
// ]

const [dataSource,setDataSource] = useState([

   {
      id:1,
      name:'John',
      email:'John@gmail.com',
      address:'john address'
   },

    {
      id:2,
      name:'David',
      email:'David@gmail.com',
      address:'david address'
   },

    {
      id:3 ,
      name:'James',
      email:'James@gmail.com',
      address:'james address'
   },

    {
      id:4,
      name:'Sam',
      email:'Sam@gmail.com',
      address:'sam address'
   }


   
])
 

const columns = [

 {
  key:"1",
  title:'ID',
  dataIndex:'id'

 },

 {
  key:"2",
  title:'Name',
  dataIndex:'name'

 },

 {
  key:"3",
  title:'Email',
  dataIndex:'email'

 },
 {
   key:"4",
   title:'Address',
   dataIndex:'address'
 },
 {
   key:"5",
   title:'Actions',
   render:(record)=>{
     return <>
     <EditOutlined onClick={()=>{
        onEditStudent(record)
     }}  />
     <DeleteOutlined onClick={()=>{
       onDeleteStudent(record)
     }
      
     } style={{color:'red' , marginLeft:12}}/>
     
     </>
   }
 }


] 

const[isEditing,setIsEditing] = useState(false)
const[editingStudent,setEditingStudent] = useState(null)

const onAddStudent = ()=>{
  const randomNumber = parseInt(Math.random()*1000)
  const newStudent = {
   id:randomNumber,
   name:"Name "+randomNumber,
   email: randomNumber + "@gmail.com",
   address:"Address "+randomNumber 
 

  }

   setDataSource(pre =>{
      return [...pre,newStudent]
   })
   
}

 const onDeleteStudent = (record) =>{
  Modal.confirm({
     title:"Are you surely want to delete ?",
     okText:"Yes",
     okType:"danger",
     onOk:()=>{
      setDataSource(pre =>{
     return pre.filter(student => student.id!==record.id)
    })

     }   
  })
    
 } 

 const onEditStudent = (record) =>{
     setIsEditing(true)
     setEditingStudent({...record})
      
 }

 const resetEditing = () =>{
    setIsEditing(false)
    setEditingStudent(null)
    
 }

 useEffect(() => {
  console.log("Data:", dataSource);
}, [dataSource]);

// const[alreadySelectedRows,setAlreadySelectedRows] = useState(['1','3'])

// const [dataSource,setDataSource] = useState([])
const[page,setPage] = useState(1)
const[pageSize,setPageSize] = useState(3)
// useEffect(() =>{
//    setLoading(true)
//     fetch('https://jsonplaceholder.typicode.com/users/1/todos')
//     .then(response=>response.json())
//     .then(data=>{
//       setDataSource(data)
//     }).catch(err =>{
//       console.log(err)
//     }).finally(()=>{
//        setLoading(false)
//     })
// },[])
return (
    <div className="App">
      <header className="App-header">
      {/* <Button type='link' href='https://www.google.com'>My First Button</Button> */}
      {/* <Button type='primary' block onClick={onButtonClick} loading={Loading} icon={<PoweroffOutlined />} className='my-button'>My First Button</Button> */}
       {/* <Input.Search placeholder='Name' maxLength={10} type='password' prefix={<UserOutlined/>} allowClear></Input.Search>  */}
       {/* prefix -left side & suffix right side */}
       {/* <p>Which Is Your Favourite Fruit?</p> */}
      
       {/* <Select mode = 'multiple' maxTagCount={2} allowClear placeholder='Select Fruit' style={{width:'50%'} } options={options}>
       {

        
        // fruits.map((fruits,index) =>{
        //   // return <Select.Option key={index} value ={fruits}></Select.Option>
          // Option is deprecated in the latest version
        // })

       }
       </Select> */}

   {
      showAlert && <Alert  type = 'error' message = 'Error' description = 'There was an error on login' closable/>
   }
      <Form form={form} onFinish={onFinish}>
      <Form.Item label='User Name' name="username" required>
        <Input placeholder='User Name' required></Input>
      </Form.Item>
      <Form.Item label='Password' name="password" required>
        <Input.Password placeholder='Password' required></Input.Password>
      </Form.Item>
     <Form.Item >
       <Button  block type='primary' htmlType='submit'>Log In</Button>
      </Form.Item>




      </Form>

      {/* <Table dataSource={data} columns={columns}  pagination> 

      </Table> */}
  
    {/* <DatePicker picker = 'quarter'>

    </DatePicker>
    <DatePicker.RangePicker/> */}

    {/* <Spin spinning={Loading}>

    </Spin>
    <Button onClick={()=>{setLoading(preValue=>!preValue)}}>Toggle Spinning</Button>
     <Spin spinning={Loading}>
      <p>p tag 1</p>
      <p>p tag 2</p>
      <p>p tag 3</p>
     </Spin> */}

     {/* <Progress percent={50} type='line' strokeColor='red' strokeWidth={50} status='active'>

     </Progress>
     <Progress percent={30} type='circle' strokeColor='red' status='exception'></Progress>
     <Progress percent={90} type='circle' strokeColor='green' status='success'></Progress> 
     <Progress percent={33} type='line' strokeColor='blue' steps={10}></Progress> */}

{/* 
     <Table loading={Loading} columns={columns} dataSource={dataSource} pagination={{current:page , pageSize:pageSize , total:20, onChange:(page,pageSize)=>{
      setPage(page)
      setPageSize(pageSize)
      //Make the API call here as per page & pageSize
     }}}>

     </Table> */} 
     
     {/* <Table columns={columns} dataSource={dataSource} rowSelection={{
      type:Checkbox ,
      selectedRowKeys:alreadySelectedRows,
      onSelect:(record)=>{
          console.log({record})
      },
      onChange:(keys)=>{
        setAlreadySelectedRows(keys)
      },
      //disabling the row
      getCheckboxProps:(record) =>({
        disabled:record.grade==='C'
      }),
      // hideSelectAll:true

      selections:
      [
        Table.SELECTION_NONE,
        Table.SELECTION_ALL,
        Table.SELECTION_INVERT,
        {
          key:'excellent',
          text:'Select Excellent Rows',
          onSelect:(allKeys) =>{
             const selectedKeys = allKeys.filter(key =>{
               const isExcellent = dataSource.find((student)=>{
                   return student.key === key && student.grade.includes('A')
               })
               return isExcellent
             })
             setAlreadySelectedRows(selectedKeys)
          }
        }

      ]

      
      
     }}>

     </Table>
 */}

<Button onClick={onAddStudent}>Add A New Student</Button>

<Table columns={columns} dataSource={dataSource} pagination={
  {
    current:page,
    pageSize:pageSize,
    onChange:(page,pageSize)=>{
       setPage(page)
       setPageSize(pageSize)
    }
  }
}>

</Table>
<Modal 
title="Edit Student" 
open = {isEditing}
okText = "Save"
onCancel={()=>{
   resetEditing()
}}

onOK = {() =>{
  setDataSource(pre=>{
     return pre.map(student =>{
       if(student.id===editingStudent.id){
        return editingStudent
       }else{
        return student
       }
     })
  })
   resetEditing()
}}

>
 
<Input value={editingStudent?.name} onChange={(e)=>{
       setEditingStudent(pre =>{
          return {...pre,name:e.target.value}
       })
}}/>
<Input value={editingStudent?.email} onChange={(e)=>{
       setEditingStudent(pre =>{
          return {...pre,email:e.target.value}
       })
}}/>
<Input value={editingStudent?.address} onChange={(e)=>{
       setEditingStudent(pre =>{
          return {...pre,address:e.target.value}
       })
}}/>
</Modal>
{/* <Space size={12} direction='vertical'>
<Switch/>
<Switch defaultChecked={true}/>
<Switch defaultChecked={true} checkedChildren = 'On' unCheckedChildren='Off'  />
<Switch defaultChecked={true} checkedChildren = 'Longer Text For On' unCheckedChildren='Longer Text For Off'  />
<Switch defaultChecked={true} checkedChildren = {<CheckOutlined/>} unCheckedChildren={<CloseOutlined/>}  onChange={(checked)=>{
  console.log("Switch is checked: ",checked)
}}   />


</Space> */}
      </header>
    </div>
  );
}

export default App;
