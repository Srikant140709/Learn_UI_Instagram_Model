# Instagram UI Replica — An Experiment in AI Safety & Cybersecurity

A front-end recreation of Instagram's user interface, vibe-coded in just two days using AI-assisted software development.

The project originally started as a way to learn UI development and understand how modern web applications are structured. However, seeing how quickly AI could generate a nearly identical interface to a widely trusted social media platform, integrate a relational database, and implement functionality that exposed stored passwords raised some concerning questions about cybersecurity and AI safety.

## What it does

- Recreates Instagram's visual appearance, layout, and navigation patterns.
- Uses React components to structure and render the user interface.
- Integrates a relational database for persistent data storage.
- Demonstrates an insecure administrative feature that exposes stored passwords through a keyboard shortcut.
- Demonstrates how quickly AI-assisted development can reproduce existing application interfaces and backend functionality.
- Explores the potential misuse of generative AI in digital impersonation, phishing, and social engineering.

## Built w/

- React
- JavaScript
- HTML & CSS
- Vite
- Oxlint
- Node.js & npm
- Relational Database
- AI-assisted code generation (Vibe Coding)

## Cybersecurity & AI Safety

One of the more concerning aspects of this project was that it took only two days to develop a nearly identical interface to a widely recognized social media platform, along with database integration and credential-handling functionality.

While the original intention was to learn UI development, the same AI capabilities could potentially be misused for digital impersonation, phishing, credential theft, and social engineering.

This project highlights several concerns surrounding AI-assisted software development:

- **Digital Impersonation:** Users often associate familiar interfaces with legitimate platforms, even though visual authenticity does not guarantee application authenticity.

- **Lower Technical Barriers:** Generative AI significantly reduces the technical knowledge, time, and resources required to develop sophisticated applications.

- **Security-Blind Code Generation:** AI-generated code can prioritize functionality and visual accuracy without adequately accounting for security, privacy, or potential misuse.

- **Lack of Contextual Risk Assessment:** AI systems may generate individually harmless components without recognizing the security implications of the resulting application.

- **Dual-Use Capabilities:** The same capabilities that make AI useful for legitimate software development can also be exploited for malicious purposes.

## Technical Observations & Security Flaws

### Relational Database & Credential Management

The project incorporates a relational database to persist user information.

Although database integration is a standard part of full-stack development, handling authentication data introduces additional security requirements, including:

- Secure password hashing using algorithms such as Argon2id or bcrypt.
- Database-level access controls.
- Server-side authentication and authorization.
- Protection of personally identifiable information (PII).
- Secure handling of database credentials and environment variables.
- Prevention of unauthorized access to sensitive records.

The ability to retrieve readable passwords highlights a fundamental security concern. Passwords should never be stored in a directly retrievable format in production applications.

### Sensitive Data Exposure

During development, a keyboard shortcut was implemented that allowed stored passwords to be viewed.

The existence of this functionality highlights several insecure design patterns:

- Exposure of sensitive authentication data.
- Reliance on hidden functionality rather than proper authorization.
- Potential violations of the principle of least privilege.
- Insufficient separation between administrative functionality and the user interface.
- Lack of appropriate safeguards around sensitive database records.

A hidden interface or keyboard shortcut is not a security mechanism. Access to sensitive information must be governed by properly implemented server-side authentication and authorization.

Even administrators should not be able to retrieve users' original passwords.

### Limitations of AI-Generated Code

One of the biggest observations from this project was the difference between generating functional software and generating secure software.

AI-assisted development can successfully produce components that satisfy functional requirements while overlooking their broader security implications.

Some limitations highlighted by this experiment include:

- Insufficient consideration of application-level threat models.
- Generation of potentially insecure architectural patterns.
- Limited understanding of the combined implications of frontend and backend functionality.
- Prioritization of immediate functionality over long-term security.
- Dependence on developers to independently validate generated code.
- Potential inconsistencies in identifying dual-use or harmful functionality.

The ability of AI to assist in recreating a trusted platform while also facilitating insecure credential-handling functionality demonstrates why code correctness alone is not a sufficient measure of AI safety.

## Why AI Safety Should Be Prioritized

The concerning aspect of this project was not simply that AI could recreate Instagram's interface, but that it could also assist in developing the underlying infrastructure and functionality capable of exposing sensitive information.

All within two days.

As generative AI continues to improve, the technical barriers associated with software development will continue to decrease. While this creates opportunities for innovation, accessibility, and productivity, it also introduces significant cybersecurity challenges.

AI safety should therefore prioritize:

- Context-aware evaluation of generated software.
- Secure-by-default code generation.
- Recognition of potentially harmful combinations of functionality.
- Prevention of insecure credential-handling practices.
- Integration of security considerations throughout the development lifecycle.
- Human oversight and independent security validation.
- Responsible handling of dual-use capabilities.

AI systems should not only evaluate whether generated code satisfies a user's requirements, but also consider the broader security implications of the resulting application.

## Challenges & What I Learned

- Understanding component-based architecture and frontend development using React.
- Working with relational databases and persistent data storage.
- Understanding the security implications of handling authentication data.
- Recognizing the difference between authentication and authorization.
- Understanding the difference between visual authenticity and application authenticity.
- Recognizing the limitations of AI-generated software.
- Understanding how individually functional components can collectively introduce security risks.
- Recognizing the importance of threat modeling, dependency auditing, and security-by-design principles.
- Learning why human oversight remains essential in AI-assisted software engineering.

## Final Thoughts

What started as a UI development experiment became an interesting lesson in cybersecurity, responsible AI development, and AI safety.

The ability to recreate a nearly identical interface of a widely trusted platform, integrate a relational database, and develop functionality that exposes stored passwords in just two days demonstrates both the capabilities of generative AI and the risks associated with its development.

The project also demonstrates that AI-generated software can be functionally successful while failing to meet fundamental cybersecurity principles.

As AI becomes increasingly capable of autonomous software development, safety mechanisms need to evolve alongside model capabilities.

AI safety should not be treated as a secondary consideration or an afterthought. It should be a fundamental part of how AI systems are designed, trained, evaluated, and deployed.

The objective should not simply be to make software development faster and more accessible, but to ensure that the resulting software is secure, ethical, and responsibly developed.

## Disclaimer

This project is an independent educational experiment intended to explore UI development, AI-assisted software engineering, cybersecurity, and AI safety.

It is not affiliated with Instagram or Meta.

The insecure functionality discussed in this project is documented for cybersecurity awareness and must not be used for credential collection, malicious impersonation, or deceptive activities.

Only synthetic credentials should be used in educational demonstrations. Insecure credential-handling functionality should be removed before any public deployment.

The observations documented in this repository are based on the development experience and do not constitute a formal security audit.
