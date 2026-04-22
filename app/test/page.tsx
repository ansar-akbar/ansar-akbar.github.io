import Link from "next/link";

export default function Test(){
    return(
        <div>
            <h1>Test</h1>
            <Link href="/" className="text-lg font-medium text-blue-600 dark:text-blue-400">
            Go to home page
          </Link>
        </div>
    )
}