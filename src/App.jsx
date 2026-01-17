
import './App.css'
import React from 'react';
import Card from './components/Card'

function App() {

  const details = [
    {
      imgsrc: "http://dummyimage.com/143x100.png/cc0000/ffffff",
      company: "Mita",
      position: "Desktop Support Technician",
      daysAgo: 1,
      b1: "Legal",
      b2: "Plaza",
      rate: "81",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/129x100.png/ff4444/ffffff",
      company: "Zoombox",
      position: "Geological Engineer",
      daysAgo: 2,
      b1: "Engineering",
      b2: "Court",
      rate: "12",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/223x100.png/dddddd/000000",
      company: "Linkbridge",
      position: "Project Manager",
      daysAgo: 3,
      b1: "Services",
      b2: "Point",
      rate: "5450",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/186x100.png/5fa2dd/ffffff",
      company: "Oyoloo",
      position: "Staff Scientist",
      daysAgo: 4,
      b1: "Support",
      b2: "Center",
      rate: null,
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/179x100.png/ff4444/ffffff",
      company: "Edgetag",
      position: "Desktop Support Technician",
      daysAgo: 5,
      b1: "Accounting",
      b2: "Avenue",
      rate: "1182",
      location: "Portalegre",
    },
    {
      imgsrc: "http://dummyimage.com/203x100.png/cc0000/ffffff",
      company: "Flashset",
      position: "Mechanical Systems Engineer",
      daysAgo: 6,
      b1: "Business Development",
      b2: "Road",
      rate: "9",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/148x100.png/5fa2dd/ffffff",
      company: "Cogibox",
      position: "Speech Pathologist",
      daysAgo: 7,
      b1: "Sales",
      b2: "Center",
      rate: "23",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/228x100.png/dddddd/000000",
      company: "Tagpad",
      position: "Office Assistant IV",
      daysAgo: 8,
      b1: "Engineering",
      b2: "Trail",
      rate: "15",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/224x100.png/dddddd/000000",
      company: "Edgeify",
      position: "Analyst Programmer",
      daysAgo: 9,
      b1: "Training",
      b2: "Plaza",
      rate: "48",
      location: null,
    },
    {
      imgsrc: "http://dummyimage.com/136x100.png/5fa2dd/ffffff",
      company: "Rhynoodle",
      position: "Administrative Officer",
      daysAgo: 10,
      b1: "Training",
      b2: "Street",
      rate: "20",
      location: null,
    },
  ];

  return (
    <>
      <div className="flex gap-4 flex-wrap justify-center">
        {details.map((item, index) => (
          <Card
            key={index}
            imgsrc={item.imgsrc}
            company={item.company}
            position={item.position}
            daysAgo={item.daysAgo}
            b1={item.b1}
            b2={item.b2}
            rate={item.rate}
            location={item.location}
          />
        ))}
        
        
      </div>
    </>
  );
}

export default App
