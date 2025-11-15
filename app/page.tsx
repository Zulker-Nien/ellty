import Image from "next/image";
import { Button } from "./components/Button";
import { Checkbox } from "./components/Checkbox";
import Checklist from "./components/Checklist";

export default function Home() {
    return (
        <div className="flex gap-4 min-h-screen items-center justify-center bg-zinc-50 font-montserrat dark:bg-black">
            <div className="flex flex-col gap-4 p-4 border border-purple-500 border-dashed rounded-lg">
                <Button>Done</Button>
                <Button variant={"variant2"}>Done</Button>
                <Button variant={"variant3"}>Done</Button>
            </div>
            <div className="flex flex-col gap-4 p-4 border border-purple-500 border-dashed rounded-lg">
                <Checkbox />
                <Checkbox variant={"variant2"} />
                <Checkbox variant={"variant3"} />
                <Checkbox variant={"variant4"} />
                <Checkbox variant={"variant5"} />
                <Checkbox variant={"variant6"} />
                <Checkbox variant={"variant7"} />
            </div>
            <div className="flex flex-col gap-4 p-4 border border-purple-500 border-dashed rounded-lg">
                <Checklist/>
                <Checklist variant={"variant2"}/>
                <Checklist variant={"variant3"}/>
                <Checklist variant={"variant4"}/>
                <Checklist variant={"variant5"}/>
                <Checklist variant={"variant6"}/>
                <Checklist variant={"variant7"}/>
            </div>
            <div className="flex flex-col gap-4 p-4 border border-purple-500 border-dashed rounded-lg">
                <div className="rounded-lg flex flex-col p-8 gap-4 bg-slate-200 dark:bg-slate-900">
                    <Checklist/>
                    <hr/>
                    <Checklist label="Page 1"/>
                    <Checklist label="Page 2"/>
                    <Checklist label="Page 3"/>
                    <Checklist label="Page 4"/>
                    <hr/>
                    <Button className="w-full">Done</Button>
                </div>
            </div>
        </div>
    );
}
