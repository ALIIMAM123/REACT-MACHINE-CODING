import { useState, useEffect, useRef } from 'react'
import './App.css'
import ImageList from './component/ImageList';
import Loader from './component/Loader';



function App() {
  const [pageNo, setPageNo] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [showLoadMore ,setShowLoadMore] = useState(false)

  const observerRef = useRef(null);
  const abortRef = useRef(null);


  const fetchData = async () => {
    if (loading || !hasMore) return;
    if (abortRef.current) {
      abortRef.current.abort();
    }
    abortRef.current = new AbortController();
    const signal = abortRef.current.signal;
    setLoading(true)

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${pageNo}`
        , { signal }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response?.json();
      setLoading(false)
      if (data.length == 0) {
        setHasMore(false)
      } else {
        setData((prevData) => [...prevData, ...data])
        setHasMore(data?.length > 0);
        // setPageNo((prevPage) => prevPage + 1)
      }


    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (hasMore && pageNo) {
      fetchData()
    }
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };

  }, [hasMore, pageNo])

  const lastItemRef = (node) => {
    if (loading) return;
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver((entries) => {
      // console.log(entries , "entries")
      if (entries && entries[0] && entries[0].
        isIntersecting && hasMore && !loading) {
          observerRef.current.disconnect();
        setPageNo((prevPage) => prevPage + 1)
      }
    },{
      threshold: 1,
    })

    if (node) {
      observerRef.current.observe(node)
    }
    
  }

  useEffect(() => {
  let timer;
  if(loading){
    timer = setTimeout(() => {
       setShowLoadMore(true)
    },2000)
  }else{
    setShowLoadMore(false)
  }

  return () => clearTimeout(timer)
  },[loading])


  console.log(data, hasMore, pageNo, 'datss')
  return (
    <>
      <div className='grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-2 gap-2'>
        {
          data?.map((item, index) => {
            const isLastItem = index === data.length - 1
            return (
              <ImageList
                item={item}
                key={item.id}
                ref={isLastItem ? lastItemRef : null}
              />
            )
          }

          )
        }
      </div>
    

      {loading && <Loader />}


      {hasMore &&  !loading && (
  <div className={`flex justify-center py-6 absolute hidden bottom-0 right-0 left-0`}>
    <button
      disabled={loading}
      onClick={() => setPageNo((prev) => prev + 1)}
      className="px-4 py-2 rounded-lg bg-black text-white disabled:opacity-50"
    >
      {loading ? "Loading..." : "Load More"}
    </button>
  </div>
)}

{hasMore &&  showLoadMore && (
  <div className={`flex justify-center py-6 absolute ${hasMore &&  showLoadMore ? 'visible': 'hidden'} hidden bottom-0 right-0 left-0`}>
    <button
      disabled={loading}
      onClick={() => setPageNo((prev) => prev + 1)}
      className="px-4 py-2 rounded-lg bg-black text-white disabled:opacity-50"
    >
      {loading ? "Loading..." : "Load More"}
    </button>
  </div>
)}


      {/* ✅ No more data message */}
{!hasMore && (
  <p className="text-center py-5 font-semibold text-gray-500">
    No more data
  </p>
)}

    </>
  )
}

export default App






























{/* <div className='bg-gray-200 min-h-screen w-full'>
        <div className='p-2'>
            <div className='flex  items-center gap-2 flex-wrap '>
              <img src = {dummyImage} className='h-55   w-full  md:w[1/2] lg:w-77  object-cover' />
              <img src = {dummyImage} className='h-55   w-full  md:w[1/2] lg:w-77  object-cover' />
              <img src = {dummyImage} className='h-55   w-full  md:w[1/2] lg:w-77  object-cover' />
              <img src = {dummyImage} className='h-55   w-full  md:w[1/2] lg:w-77  object-cover' />
            </div>
        </div>
      </div> */}

{/* <div className="bg-gray-200 min-h-screen w-full p-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
          <img src={dummyImage} className="w-full h-[220px] object-cover rounded" />
          <img src={dummyImage} className="w-full h-[220px] object-cover rounded" />
          <img src={dummyImage} className="w-full h-[220px] object-cover rounded" />
          <img src={dummyImage} className="w-full h-[220px] object-cover rounded" />
        </div>
      </div> */}

{/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 auto-rows-[220px]">
  
  <img
    src={dummyImage}
    className="w-full h-full object-cover rounded sm:col-span-2 sm:row-span-2"
  />
  <img src={dummyImage} className="w-full h-full lg:col-span-2 object-cover rounded" />
  <img src={dummyImage} className="w-full h-full object-cover rounded" />
  <img src={dummyImage} className="w-full h-full object-cover rounded" />
  <img src={dummyImage} className="w-full h-full object-cover rounded" />
</div> */}
