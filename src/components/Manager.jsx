import React from 'react';
import { useRef, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef()
  const [form, setform] = useState({ site: '', username: '', password: '' });
  const [passwordArray, setpasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem('passwords');
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const copyText = (text)=>{
    navigator.clipboard.writeText(text)
  }

  const showPassword = () => {
    
    if (ref.current.src.includes('eyecross.png')) {
      ref.current.src = 'src\\assets\\eye.png';
      passwordRef.current.type = 'password';
    } else {
      ref.current.src = 'src\\assets\\eyecross.png';
      passwordRef.current.type = 'text';
    }
  };

  const savePassword = () => {
    if(form.site.length >3 && form.username.length >3 && form.password.length >3){
    setpasswordArray([...passwordArray, {...form, id: uuidv4()}]);
    localStorage.setItem('passwords', JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
    setform({ site: '', username: '', password: '' });
    }
    else{
      alert("error: Password not saved")
    }
  };

   const deletePassword = (id) => {
    let c = confirm("Do you really want  to delete this password ?")
    if(c){
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      localStorage.setItem(
        'passwords',
        JSON.stringify(passwordArray.filter((item) => item.id !== id))
      );
    }
   };

   const editPassword = (id) => {
     setform(passwordArray.filter(i=>i.id===id)[0])
     setpasswordArray(passwordArray.filter(item=>item.id!==id))
   };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className=" md:mycontainer min-h-[83.35vh]">
      <h1 className="text-4xl font-bold text-center">
        <span className="text-green-500">&lt;</span>
        <span>Pass</span>
        <span className="text-green-500">OP/&gt;</span>
      </h1>
      <p className="text-green-900 text-lg text-center">
        Your Own Password Manager
      </p>
      <div className="flex flex-col p-4 text-black gap-8 items-center">
        <input
          value={form.site}
          onChange={handleChange}
          placeholder="Enter Website URL"
          className="rounded-full border border-green-500 w-full p-4 py-1"
          type="text"
          name="site"
          id="site"
        />
        <div className="flex flex-col md:flex-row w-full justify-between gap-8">
          <input
            value={form.username}
            onChange={handleChange}
            placeholder="Enter Username"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="username"
            id="username"
          />
          <div className="relative">
            <input
              ref={passwordRef}
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="password"
              name="password"
              id="password"
            />
            <span
              className="absolute right-[3px] top-[4px] cursor-pointer"
              onClick={showPassword}>
              <img
                ref={ref}
                className="p-1"
                width={26}
                src="src\assets\eye.png"
                alt="eye"
              />
            </span>
          </div>
        </div>
        <button
          onClick={savePassword}
          className="flex justify-center items-center bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit gap-2 border border-green-900">
          <img src="src\assets\add.svg" alt="" />
          Save
        </button>
      </div>
      <div className="passwords">
        <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
        {passwordArray.length === 0 && <div> No Passwords To Show </div>}
        {passwordArray.length != 0 && (
          <table className="table-auto w-full rounded-md overflow-hidden mb-10">
            <thead className="bg-green-800 text-white">
              <tr>
                <th className="py-2">Site</th>
                <th className="py-2">Username</th>
                <th className="py-2">Password</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-green-100">
              {passwordArray.map((item, index) => {
                return (
                  <tr key={index}>
                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center ">
                        <a href={item.site} target="_blank">
                          {item.site}
                        </a>
                        <div
                          className="lordiconcopy cursor-pointer size-7"
                          onClick={() => {
                            copyText(item.site);
                          }}>
                          <img
                            style={{
                              width: '25px',
                              height: '25px',
                              paddingTop: '3px',
                              paddingLeft: '3px',
                            }}
                            src="src\assets\copy.svg"
                            alt=""
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center ">
                        {item.username}
                        <div
                          className="lordiconcopy cursor-pointer size-7"
                          onClick={() => {
                            copyText(item.username);
                          }}>
                          <img
                            style={{
                              width: '25px',
                              height: '25px',
                              paddingTop: '3px',
                              paddingLeft: '3px',
                            }}
                            src="src\assets\copy.svg"
                            alt=""
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-2 border border-white text-center">
                      <div className="flex items-center justify-center ">
                        {item.password}
                        <div
                          className="lordiconcopy cursor-pointer size-7"
                          onClick={() => {
                            copyText(item.password);
                          }}>
                          <img
                            style={{
                              width: '25px',
                              height: '25px',
                              paddingTop: '3px',
                              paddingLeft: '3px',
                            }}
                            src="src\assets\copy.svg"
                            alt=""
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-2 border border-white text-center">
                      <div className="flex justify-center items-center gap-2">
                        <span
                          className="cursor-pointer"
                          onClick={() => {
                            editPassword(item.id);
                          }}>
                          <img
                            src="src\\assets\\edit.svg"
                            style={{ width: '25px', height: '25px' }}
                            alt="edit"
                          />
                        </span>
                        <span
                          className="cursor-pointer"
                          onClick={() => {
                            deletePassword(item.id);
                          }}>
                          <img
                            src="src\\assets\\delete.svg"
                            style={{ width: '25px', height: '25px' }}
                            alt="delete"
                          />
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Manager;
