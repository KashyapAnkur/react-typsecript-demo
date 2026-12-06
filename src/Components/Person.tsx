type PersonProps = {
    name: {
        fName: string;
        lName: string;
    }
};

export const Person = ({ name }: PersonProps) => {
    return (
        <>
            {name.fName} {name.lName}
        </>
    )
};