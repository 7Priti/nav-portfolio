import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

 const SAMPLE_BLOGS = [
        {
            id: 1,
            title: "Get started",
            Desc: "Read our getting started guide to get the most out of your Capitalmind subscription",
           
        },
        {
            id: 2,
            title: "Community",
            Desc: "Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers.",
     
        },
         {
            id: 3,
            title: "Visit website",
            Desc: "Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers.",
     
        },
    ];
    const SAMPLE_BLOGS1 =[
         {
            id: 1,
            Date:"Apr 18,2024",
            title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
            Desc: "We are increasing the duration of our Fixed Income porfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to futher increase the duration of the Gilt funds we hold",
           
        },
        {
            id: 2,
            Date:"Apr 05,2024",
            title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
            Desc: "We are increasing the duration of our Fixed Income porfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to futher increase the duration of the Gilt funds we hold",
           
        },
        {
            id: 3,
            Date:"Apr 03,2024",
            title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
            Desc: "We are increasing the duration of our Fixed Income porfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to futher increase the duration of the Gilt funds we hold",
           
        },
        {
            id: 4,
            Date:"Mar 27,2024",
            title: "A Small CAD for India, Yet Again",
            Desc: "We are increasing the duration of our Fixed Income porfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to futher increase the duration of the Gilt funds we hold",
           
        },
    ]
const Home = () => {
    


    
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-semibold ">Home</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mx-0 row">
                        {SAMPLE_BLOGS.map(b => (
                            <article key={b.id} className="col-lg-4">
                               <div className="image-hover img-shadow-1 bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition">
                                <h5 className="font-semibold mt-2 ">{b.title}</h5>
                                <p className="text-sm text-gray-600 mt-2 mb-0">{b.Desc}</p>
                              </div>
                            </article>
                        ))}
                    </div>
                    <div className="flex items-center justify-between my-4">
                        <h5 className="text-2xl font-semibold">Latest Posts</h5>
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mx-0 row">
                     {SAMPLE_BLOGS1.map(b => (
                            <article key={b.id} className="col-lg-6 mb-3">
                            <div className="image-hover img-shadow-1 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition">
                                <div className="text-sm text-gray-400">{b.Date}</div>
                                <h4 className="font-semibold mt-2">{b.title}</h4>
                                <p className="text-sm text-muted mt-2">{b.Desc}</p>
                                 <div className="mt-3 flex items-center justify-between">
                                    <div className="text-xs text-danger font-semibold">Read more →</div>
                                </div> 
                                </div>
                            </article>
                        ))}
                         </div>
                </div>


               
            </div>
        </>
    )
}
export default Home