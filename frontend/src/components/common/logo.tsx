import {ScanFace} from 'lucide-react'

export default function Logo() {
    return (
        <div className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                <ScanFace size={24} strokeWidth={2}/>
            </div>
            <span className="text-2xl font-bold tracking-tight">Attend
                <span className="text-primary">X</span>
            </span>
        </div>
    )
}