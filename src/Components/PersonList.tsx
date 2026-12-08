import { PersonListProps } from "./PersonProps/PersonListProps";

export const PersonList = ({ names }: PersonListProps) => {
    return (
        <>
            {names.length > 0 && names.map((name) => (
                <div key={name.first+name.last}>
                    {`${name.first} ${name.last}`}<br />
                </div>
            ))}
        </>
    )
};