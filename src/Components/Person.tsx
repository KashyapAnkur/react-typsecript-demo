import { PersonProps } from './PersonProps/PersonProps';

export const Person = ({ name }: PersonProps) => {
    return (
        <>
            {name.first} {name.last}
        </>
    )
};