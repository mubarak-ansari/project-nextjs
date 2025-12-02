 import React from 'react'
 
 const page = () => {
   return (
     < >
    <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <img 
                    src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29udGFjdCUyMHVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600" 
                    alt="Contact Us" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
                <form className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full p-2 border rounded"
                    />
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full p-2 border rounded"
                    />
                    <textarea 
                        placeholder="Your Message" 
                        className="w-full p-2 border rounded h-32"
                    ></textarea>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                        Send Message
                    </button>
                </form>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
                <img 
                    src="https://images.unsplash.com/photo-1548345680-f5475ea5df84?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bG9jYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600" 
                    alt="Our Location" 
                    className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h2 className="text-2xl font-semibold mb-4">Visit Us</h2>
                <p className="text-gray-600 mb-4">123 Business Street</p>
                <p className="text-gray-600 mb-4">City, State 12345</p>
                <p className="text-gray-600 mb-4">Phone: (555) 123-4567</p>
                <p className="text-gray-600">Email: contact@example.com</p>
            </div>
        </div>
    </div>
     </ >
   )
 }
 
 export default page
 