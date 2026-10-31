type LineProps = { w?: string };

export const Line = ({ w = "100%" }: LineProps) => <div className="ph line" style={{ width: w }} />;
