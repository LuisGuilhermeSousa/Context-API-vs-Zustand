import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface ICodeBlockProps {
  codeString: string;
}

export default function CodeBlock({ codeString }: ICodeBlockProps) {
  return (
    <SyntaxHighlighter language="javascript" style={oneDark}>
      {codeString}
    </SyntaxHighlighter>
  );
}
