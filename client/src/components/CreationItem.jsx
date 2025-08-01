// import React, { useState } from 'react'
// import Markdown from 'react-markdown'
// const CreationItem = ({item}) => {

//     const [expanded, setExpanded] = useState(false);

//   return (
//     <div onClick={()=>setExpanded(!expanded)} className='p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer'> 
//       <div className='flex justify-between items-center gap-4 '>
//         <div>
//             <h2>{item.prompt}</h2>
//             <p className='text-gray-500'>{item.type}-{new Date(item.created_at).toLocaleDateString()}</p>
//         </div>
//         <button className='bg-[#EFF6FF] border border-[#bfdbfe] text-[#1e40af] px-4 py-1 rounded-full'>
//             {item.type}
//         </button>
//       </div>
//       {
//         expanded && (
//         <div>
//             {item.type === 'image'?(
//                 <div>
//                     <img src={item.content} className='mt-3 w-full max-w-md' alt="" />
//                 </div>    
//             ):(
//                 <div>
//                     <Markdown className='reset-tw'>
//                       {item.content}  
//                     </Markdown>
                    
//                 </div>    
//             )}
//         </div>
//     )
//       }
//     </div>
//   )
// }

// export default CreationItem

import React, { useState } from 'react'
import Markdown from 'react-markdown'

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div onClick={() => setExpanded(!expanded)} className='p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer'>
      <div className='flex justify-between items-center gap-4 '>
        <div>
          <h2>{item.prompt}</h2>
          <p className='text-gray-500'>{item.type} - {new Date(item.created_at).toLocaleDateString()}</p>
        </div>
        <button className='bg-[#EFF6FF] border border-[#bfdbfe] text-[#1e40af] px-4 py-1 rounded-full'>
          {item.type}
        </button>
      </div>

      {expanded && (
        <div>
          {item.type === 'image' ? (
            <div>
              <img src={item.content} className='mt-3 w-full max-w-md' alt="" />
            </div>
          ) : (
            <div className="prose max-w-none mt-3">
              <Markdown
                children={item.content}
                components={{
                  p: ({ node, ...props }) => <p className="text-gray-800 mb-2" {...props} />,
                  h1: ({ node, ...props }) => <h1 className="text-xl font-bold mb-2" {...props} />,
                  code: ({ node, inline, className, children, ...props }) => (
                    <code className={`bg-gray-100 px-1 rounded ${className || ''}`} {...props}>
                      {children}
                    </code>
                  )
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;
