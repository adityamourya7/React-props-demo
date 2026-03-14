import React from 'react';
import CardFunc from './assets/components/card.jsx';
import './App.css';

function App() {

  const jobs = [
    {
      role: ["Software", "Engineer"],
      payPerHour: "$120/hr",
      company: "Google",
      companyLogo: "https://logo.clearbit.com/google.com"
    },
    {
      role: ["Frontend", "Developer"],
      payPerHour: "$105/hr",
      company: "Meta",
      companyLogo: "https://logo.clearbit.com/meta.com"
    },
    {
      role: ["Backend", "Engineer"],
      payPerHour: "$115/hr",
      company: "Amazon",
      companyLogo: "https://logo.clearbit.com/amazon.com"
    },
    {
      role: ["iOS", "Developer"],
      payPerHour: "$110/hr",
      company: "Apple",
      companyLogo: "https://logo.clearbit.com/apple.com"
    },
    {
      role: ["Machine Learning", "Engineer"],
      payPerHour: "$130/hr",
      company: "Netflix",
      companyLogo: "https://logo.clearbit.com/netflix.com"
    },
    {
      role: ["Cloud", "Engineer"],
      payPerHour: "$118/hr",
      company: "Microsoft",
      companyLogo: "https://logo.clearbit.com/microsoft.com"
    },
    {
      role: ["DevOps", "Engineer"],
      payPerHour: "$112/hr",
      company: "Tesla",
      companyLogo: "https://logo.clearbit.com/tesla.com"
    },
    {
      role: ["Data", "Scientist"],
      payPerHour: "$125/hr",
      company: "NVIDIA",
      companyLogo: "https://logo.clearbit.com/nvidia.com"
    }
  ];
  return <div className="wrapper">
    {jobs.map((value) => {
      return <CardFunc Role={value.role} Pay={value.payPerHour} />
    })}
  </div>
}

export default App;