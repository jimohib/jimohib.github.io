import{j as e,H as y}from"./index-DfN0XnaE.js";import{r as s}from"./vendor-K6u_iPyJ.js";const c="https://jimohib.github.io",A=({title:t="Ibrahim Jimoh - AI Engineer and Robotics Researcher",description:n="AI Engineer, Roboticist, and Researcher at Carnegie Mellon University currently specializing in Human-Robot Interaction, Machine Learning, and Reinforcement Learning.",keywords:i="AI Engineer, Robotics, Machine Learning, Reinforcement Learning, Carnegie Mellon, Human-Robot Interaction, Social Robotics, Python, Deep Learning",image:o="/profile_pic.jpg",url:r=c,type:a="website"})=>e.jsxs(y,{children:[e.jsx("title",{children:t}),e.jsx("meta",{name:"description",content:n}),e.jsx("meta",{name:"keywords",content:i}),e.jsx("meta",{name:"author",content:"Ibrahim Jimoh"}),e.jsx("meta",{property:"og:title",content:t}),e.jsx("meta",{property:"og:description",content:n}),e.jsx("meta",{property:"og:image",content:`${c}${o}`}),e.jsx("meta",{property:"og:url",content:r}),e.jsx("meta",{property:"og:type",content:a}),e.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),e.jsx("meta",{name:"twitter:site",content:"@jhmohib"}),e.jsx("meta",{name:"twitter:creator",content:"@jhmohib"}),e.jsx("meta",{name:"twitter:title",content:t}),e.jsx("meta",{name:"twitter:description",content:n}),e.jsx("meta",{name:"twitter:image",content:`${c}${o}`}),e.jsx("link",{rel:"canonical",href:r}),e.jsx("meta",{name:"robots",content:"index, follow"}),e.jsx("meta",{name:"googlebot",content:"index, follow"}),e.jsx("script",{type:"application/ld+json",children:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:"Ibrahim Jimoh",jobTitle:"AI Engineer and Robotics Researcher",affiliation:{"@type":"Organization",name:"Carnegie Mellon University"},alumniOf:[{"@type":"Organization",name:"Carnegie Mellon University"},{"@type":"Organization",name:"Federal University of Technology Minna"}],email:"ibjhmoh@gmail.com",url:c,sameAs:["https://linkedin.com/in/jimohibrahim24","https://github.com/jimohib","https://twitter.com/jhmohib"],knowsAbout:["Artificial Intelligence","Robotics","Machine Learning","Human-Robot Interaction","Deep Learning","Computer Vision","Reinforcement Learning"]})})]});/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),l=(...t)=>t.filter((n,i,o)=>!!n&&n.trim()!==""&&o.indexOf(n)===i).join(" ").trim();/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=s.forwardRef(({color:t="currentColor",size:n=24,strokeWidth:i=2,absoluteStrokeWidth:o,className:r="",children:a,iconNode:m,...h},d)=>s.createElement("svg",{ref:d,...b,width:n,height:n,stroke:t,strokeWidth:o?Number(i)*24/Number(n):i,className:l("lucide",r),...h},[...m.map(([g,p])=>s.createElement(g,p)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=(t,n)=>{const i=s.forwardRef(({className:o,...r},a)=>s.createElement(v,{ref:a,iconNode:n,className:l(`lucide-${f(t)}`,o),...r}));return i.displayName=`${t}`,i};/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=u("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=u("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),w=[{title:"Building Culturally Sensitive Robots: Lessons from Social Robotics",excerpt:"Exploring how cultural context shapes human-robot interactions and the importance of designing systems that respect diverse cultural norms and communication styles. In this post, I share insights from my research and discuss the challenges of creating robots that can adapt to different cultural contexts.",date:"2025-04-15",readTime:8,category:"AI Robotic Research",slug:"culturally-sensitive-ai-social-robotics",author:"Ibrahim",content:`
When I first started working on social robotics at Carnegie Mellon's Human-Robot Interaction Lab, I quickly realized that creating truly effective AI systems requires more than just advanced algorithms and sophisticated hardware. The missing piece that often determines success or failure is cultural sensitivity.

## The Challenge of Cross-Cultural AI

In my research, I've observed how the same robot behavior can be perceived completely differently across cultures. A robot that maintains direct eye contact might be seen as confident and trustworthy in Western contexts, but could be interpreted as disrespectful or aggressive in cultures where direct eye contact with authority figures is discouraged.

This realization led me to focus on developing AI systems that can adapt their behavior based on cultural context. It's not enough to have a one-size-fits-all approach when the "fit" varies so dramatically across different cultural backgrounds.

## Key Insights from Social Robotics Research

Through my work on behavior trees for culturally sensitive robots, I've identified several critical factors that AI systems must consider:

### 1. Communication Styles
Different cultures have vastly different communication norms. Some cultures value direct communication, while others rely heavily on context and implicit understanding. AI systems need to recognize and adapt to these differences.

### 2. Personal Space and Physical Interaction
The appropriate distance for interaction varies significantly across cultures. What feels comfortable in one culture might feel invasive or distant in another.

### 3. Authority and Hierarchy
How AI systems should respond to and acknowledge different social hierarchies is crucial for acceptance and effectiveness.

## Practical Applications

In my current research, I'm developing algorithms that can:

- **Detect cultural context** through various environmental and behavioral cues
- **Adapt communication patterns** based on identified cultural preferences
- **Learn from interactions** to improve cultural sensitivity over time

## Looking Forward

The future of AI lies not just in making systems smarter, but in making them more culturally aware and sensitive. This is particularly important as AI systems are deployed globally and interact with increasingly diverse populations.

## Conclusion

Building culturally sensitive AI isn't just about being politically correct—it's about creating systems that actually work for everyone, regardless of their cultural background. As we continue to advance AI technology, we must ensure that our progress includes everyone, not just those from the cultures where these systems are primarily developed.

The lessons I've learned from social robotics have broader implications for all AI systems. Whether it's a chatbot, a recommendation system, or an autonomous vehicle, cultural sensitivity should be a core design principle, not an afterthought.

---

*This work is part of my ongoing research at Carnegie Mellon University's Human-Robot Interaction Lab, focusing on developing more inclusive and culturally adaptive AI systems.*
`},{title:"The Future of Human-Robot Interaction in Africa",excerpt:"Discussing the unique opportunities and challenges for implementing social robotics in African contexts, with insights from ongoing research projects.",date:"2024-11-28",readTime:6,category:"Robotics",slug:"future-hri-africa",author:"Ibrahim",content:`
## Introduction

As robotics technology continues to advance, the potential for human-robot interaction (HRI) in Africa is becoming increasingly significant. This blog post explores the unique opportunities and challenges that arise when implementing social robotics in African contexts.

## Opportunities

1. **Cultural Relevance**: African cultures are rich and diverse, providing a unique backdrop for developing culturally sensitive AI systems. By understanding local customs and communication styles, we can create robots that resonate with users on a deeper level.

2. **Community Engagement**: Social robots have the potential to enhance community engagement by facilitating communication and collaboration among individuals. This is particularly important in regions where access to information and resources is limited.

3. **Education and Skill Development**: Robots can play a crucial role in education by providing personalized learning experiences and helping to bridge the digital divide. This is especially relevant in rural areas where educational resources may be scarce.

## Challenges

1. **Infrastructure Limitations**: Many African countries face significant infrastructure challenges, including limited internet access and unreliable power supply. These factors can hinder the deployment and effectiveness of social robots.

2. **Cultural Sensitivity**: Developing robots that are culturally sensitive requires a deep understanding of local customs and values. This necessitates collaboration with local communities and stakeholders throughout the design process.

3. **Ethical Considerations**: The deployment of social robots in Africa raises important ethical questions, particularly regarding privacy, consent, and the potential for bias in AI systems. It is essential to address these concerns proactively to build trust and ensure equitable outcomes.

## Conclusion

The future of human-robot interaction in Africa is filled with potential, but it also requires careful consideration of the unique cultural and contextual factors at play. By prioritizing cultural sensitivity and community engagement, we can develop social robots that truly serve the needs of African communities.

---

*This work is part of my ongoing research at Carnegie Mellon University's Human-Robot Interaction Lab, focusing on developing more inclusive and culturally adaptive AI systems.*
`}],R=t=>w.find(n=>n.slug===t),C=t=>new Date(t).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});export{j as C,A as S,k as a,w as b,u as c,C as f,R as g};
