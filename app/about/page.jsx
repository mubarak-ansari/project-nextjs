 import React from 'react'
 
 const page = () => {
return (
    <>
        <main style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem', lineHeight: 1.6 }}>
            <h1 className='text-center font-bold text-4xl p-3'>About Us</h1>

            {/* Hero image (place image at public/images/about-hero.jpg) */}
            <img
                src="https://plus.unsplash.com/premium_photo-1663047018082-009032ba8789?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmVzc29yfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
                alt="Team collaborating"
                style={{ width: '100%', height: 'auto', borderRadius: 8, marginBottom: '1rem' }}
            />

            <p>
                We build fast, accessible web applications using Next.js and modern web
                standards. Our goal is to deliver reliable, maintainable products with a
                focus on performance and developer experience.
            </p>

            <section aria-labelledby="mission">
                <h2 id="mission">Mission</h2>
                <p>
                    To empower teams to ship delightful, scalable experiences by combining
                    great design, tooling, and thoughtful engineering.
                </p>
            </section>

            <section aria-labelledby="values">
                <h2 id="values">Values</h2>
                <ul>
                    <li>Performance-first</li>
                    <li>Developer happiness</li>
                    <li>Accessibility by default</li>
                    <li>Clear, maintainable code</li>
                </ul>
            </section>

            <section aria-labelledby="team">
                <h2 id="team">Team</h2>

                {/* Team grid - place images at public/images/team-alex.jpg, team-maya.jpg, team-sam.jpg */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ textAlign: 'center', width: 180 }}>
                        <img
                            src="https://images.unsplash.com/photo-1562788869-4ed32648eb72?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                            alt="Alex — Product & Design"
                            style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: '50%' }}
                        />
                        <div style={{ marginTop: 8 }}>
                            <strong>Alex</strong>
                            <div style={{ fontSize: 13, color: '#555' }}>Product & Design</div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', width: 180 }}>
                        <img
                            src="https://images.unsplash.com/photo-1607990283143-e81e7a2c9349?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                            alt="Maya — Frontend Engineer"
                            style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: '50%' }}
                        />
                        <div style={{ marginTop: 8 }}>
                            <strong>Maya</strong>
                            <div style={{ fontSize: 13, color: '#555' }}>Frontend Engineer</div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', width: 180 }}>
                        <img
                            src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHByb2Zlc3NvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                            alt="Sam — Backend Engineer"
                            style={{ width: 140, height: 140, objectFit: 'cover', borderRadius: '50%' }}
                        />
                        <div style={{ marginTop: 8 }}>
                            <strong>Sam</strong>
                            <div style={{ fontSize: 13, color: '#555' }}>Backend Engineer</div>
                        </div>
                    </div>
                </div>
            </section>

            <section aria-labelledby="contact" style={{ marginTop: '1.25rem' }}>
                <h2 id="contact">Contact</h2>
                <p>
                    Email: <a href="mailto:hello@example.com">hello@example.com</a>
                    <br />
                    Follow: <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                </p>
            </section>
        </main>
    </>
)
 }
 
 export default page
 