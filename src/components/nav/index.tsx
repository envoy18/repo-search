import React from "react";

export const Nav: React.FC = () => { 

    return (
        <div className="w-full bg-sidebar-bg font-mono">
            <div className="px-6 py-5 text-white justify-start">
                <div className="justify-start">
                    <div className="hover:text-cyan-400 cursor-pointer text-3xl">
                        Github Repo Search
                    </div>
                </div>
            </div>
        </div>
    );
}