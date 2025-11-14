"use client";

import React, { useRef, useState, useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import { FaRegImages } from "react-icons/fa6";
import { RiCloseLargeFill } from "react-icons/ri";
import "react-toastify/dist/ReactToastify.css";
import { useCustomSession } from "@/app/hooks/client_site";
import Image from "next/image";

const AddProduct = () => {
  
  const fileRef = useRef(null);

  const {session} = useCustomSession()

  console.log(session.user.id)

  const [previews, setPreviews] = useState({
    image: null,
    video: null,
  });
  const [mediaFiles, setMediaFiles] = useState({
    image: null,
    video: null,
  });

  const handleClick = (e) => {
    e.preventDefault();
    fileRef.current.click();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = { image: null, video: null };
    const newMediaFiles = { image: null, video: null };

    files.forEach((file) => {
      const url = URL.createObjectURL(file);

      if (file.type.startsWith("image/") && !newPreviews.image) {
        newPreviews.image = url;
        newMediaFiles.image = file;
      } else if (file.type.startsWith("video/") && !newPreviews.video) {
        newPreviews.video = url;
        newMediaFiles.video = file;
      }
    });

    setPreviews(newPreviews);
    setMediaFiles(newMediaFiles);
  };

  const [course, setCourse] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState('')
  const { title, price, category, stock, description } = course;

//   const { user } = useContext(AuthContext);

  const handleChange = (e) => {
    const name = e.target.name;
    setCourse((prev) => ({
      ...prev,
      [name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mediaFiles.image && !mediaFiles.video) {
      toast.error("Please select at least one image or video!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("stock", stock);
    formData.append("description", description);

    if (mediaFiles.image) formData.append("image", mediaFiles.image);
    if (mediaFiles.video) formData.append("video", mediaFiles.video);

    try {
      const res = await fetch(`/api/products/create/${session?.user?.id}`, {
        method: "POST",
        // headers: {
        //   Authorization: `${user?.token}`,
        // },
        body: formData,
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        toast.error(data.error);
        return;
      }

      toast.success(data.message || "Product added successfully!");
      setMessage(data.message)
      setCourse({
        title: "",
        price: "",
        category: "",
        stock: "",
        description: "",
      });
      setPreviews({ image: null, video: null });
      setMediaFiles({ image: null, video: null });
    } catch (error) {
      console.error("Upload Error:", error);
      toast.error("Something went wrong while uploading!");
    }
  };

  return (
    <div className="min-h-screen mt-10 p-2 flex justify-center  w-full ">
      <ToastContainer position="top-right" theme="colored" />
      <div className="mt-10">
        <form
          className="border border-white py-4 px-6 mb-10 shadow-2xl rounded-lg"
          onSubmit={handleSubmit}
        >
          {/* Upload Section */}
          <div>
            <div className="flex justify-center border bg-blue-100 border-white mt-4 mb-6 rounded">
              <button
                onClick={handleClick}
                className="text-blue-300 font-semibold my-2 cursor-pointer"
              >
                Upload Product Image / Video
              </button>
              <FaRegImages className="text-blue-300 mt-3.5 ml-3" />
            </div>
            <input
              type="file"
              ref={fileRef}
              accept="image/*,video/*"
              multiple
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          {/* Preview Section */}
          <div>
            {previews?.image && (
              <div className="relative">
                <Image
                  src={previews.image}
                  className=" rounded-[5px] shadow-lg mb-5"
                   alt="Preview"
                   width={320}
                   height={320}
                />
                <RiCloseLargeFill
                  className="absolute top-5 right-5 text-2xl text-gray-400 cursor-pointer hover:text-red-700 border hover:border-red-700"
                  onClick={() => setPreviews((prev) => ({ ...prev, image: null }))}
                />
              </div>
            )}
            {previews?.video && (
              <video
                src={previews.video}
                controls
                width="320"
                className="rounded shadow-lg mb-3"
              />
            )}
          </div>

          {/* Input Fields */}
          <div className="mb-6">
            <input
              type="text"
              className="bg-blue-100 w-[320px] px-2 py-1.5 text-blue-700 outline-none"
              name="title"
              placeholder="Title..."
              onChange={handleChange}
              value={title}
            />
          </div>

          <div className="mb-6">
            <input
              type="number"
              className="bg-blue-100 w-[320px] px-2 py-1.5 text-blue-700 outline-none"
              name="price"
              placeholder="Price..."
              onChange={handleChange}
              value={price}
            />
          </div>

          <div className="mb-6">
            <input
              type="text"
              className="bg-blue-100 w-[320px] px-2 py-1.5 text-blue-700 outline-none"
              name="category"
              placeholder="Category (e.g. Oil, Ghee, Ice Cream...)"
              onChange={handleChange}
              value={category}
            />
          </div>

          <div className="mb-6">
            <input
              type="number"
              className="bg-blue-100 w-[320px] px-2 py-1.5 text-blue-700 outline-none"
              name="stock"
              placeholder="Stock (Total number of products)"
              onChange={handleChange}
              value={stock}
            />
          </div>

          <div className="mb-6">
            <textarea
              className="bg-blue-100 text-blue-700 w-[320px] h-[100px] outline-none px-2"
              name="description"
              placeholder="Description..."
              onChange={handleChange}
              value={description}
            />
          </div>

          {error && (
            <div className="w-[320px] text-center mb-4">
              <h2 className="text-red-800 mt-3">{error}</h2>
            </div>
          )}

          
          {message && (
            <div className="w-[320px] text-center mb-4">
              <h2 className="text-green-800 mt-3">{message}</h2>
            </div>
          )}

          {/* Submit Button */}
          <div className="mb-10">
            <button
              type="submit"
              className="bg-amber-600 py-1.5 px-2 font-semibold w-[320px] cursor-pointer hover:bg-amber-500 text-white rounded"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
