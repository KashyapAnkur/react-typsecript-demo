import { ReactElement } from "react";

type OscarProps = {
    children: ReactElement;
};

export const Oscar = ({ children }: OscarProps) => {
    return (
        <>
            {children}    
        </>
    )
};