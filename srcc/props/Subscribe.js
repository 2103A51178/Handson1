
export  default function Subscribe({userName,buttonName,children}) {
    return (
        <>
            <p>Ready to watch? Enter your email to create or restart your membership {userName}.</p>
            <input
                type="email"
                placeholder="Email address"
            />
            <button style={{ color: "white", backgroundColor: "red" }}>{buttonName}</button>
            {children}
        </>
    )
}
 