import { useState, useEffect, useRef } from 'react'
import { Subject, debounceTime, distinctUntilChanged, filter } from 'rxjs'

function SearchBar({ onSearch }){
    const [text, setText] = useState('')
    const input$ = useRef(new Subject())

    useEffect(() => {
        const sub = input$.current
        .pipe(
            debounceTime(600),
            filter((v) => v.trim().length > 1),
            distinctUntilChanged()
        )
        .subscribe((v) => onSearch(v.trim()))
        return () => sub.unsubscribe()
    }, [onSearch])


    const handleChange = (e) => {
        setText(e.target.value)
        input$.current.next(e.target.value)
    }

    return <input className="search" value={text} onChange={handleChange} placeholder='Type a city' />
}

export default SearchBar