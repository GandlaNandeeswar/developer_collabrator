import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import {
  useState,
  useEffect,
} from "react";

import API from "../services/api";


function Kanban() {

  const [tasks, setTasks] = useState({
    todo: [],
    in_progress: [],
    review: [],
    completed: [],
  });


  const columns = {
    todo: "TODO",
    in_progress: "IN PROGRESS",
    review: "REVIEW",
    completed: "COMPLETED",
  };


  // ================= FETCH TASKS =================

  useEffect(() => {

    fetchTasks();

  }, []);


  const fetchTasks = async () => {

    try {

      const res = await API.get("/tasks");

      const groupedTasks = {
        todo: [],
        in_progress: [],
        review: [],
        completed: [],
      };

      res.data.tasks.forEach((task) => {

        groupedTasks[task.status].push({
          id: task.id.toString(),
          title: task.title,
        });
      });

      setTasks(groupedTasks);

    } catch (error) {

      console.log(error);
    }
  };


  // ================= DRAG FUNCTION =================

  const onDragEnd = async (result) => {

    const { source, destination } = result;

    if (!destination) return;

    const sourceColumn = source.droppableId;

    const destColumn = destination.droppableId;

    const sourceItems = [...tasks[sourceColumn]];

    const destItems = [...tasks[destColumn]];

    const [movedItem] = sourceItems.splice(
      source.index,
      1
    );


    // SAME COLUMN
    if (sourceColumn === destColumn) {

      sourceItems.splice(
        destination.index,
        0,
        movedItem
      );

      setTasks({
        ...tasks,
        [sourceColumn]: sourceItems,
      });

    } else {

      // DIFFERENT COLUMN
      destItems.splice(
        destination.index,
        0,
        movedItem
      );

      setTasks({
        ...tasks,
        [sourceColumn]: sourceItems,
        [destColumn]: destItems,
      });


      // UPDATE STATUS IN BACKEND
      try {

        await API.put(
          `/tasks/${movedItem.id}/status`,
          {
            status: destColumn,
          }
        );

      } catch (error) {

        console.log(error);
      }
    }
  };


  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Project Kanban Board
        </h1>


        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Create Task
        </button>

      </div>


      {/* BOARD */}

      <DragDropContext onDragEnd={onDragEnd}>

        <div className="grid grid-cols-4 gap-6">

          {Object.entries(columns).map(
            ([columnId, columnTitle]) => (

              <Droppable
                droppableId={columnId}
                key={columnId}
              >

                {(provided) => (

                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="bg-white rounded shadow p-4 min-h-[500px]"
                  >

                    {/* COLUMN TITLE */}

                    <h2 className="text-xl font-bold mb-4">
                      {columnTitle}
                    </h2>


                    {/* TASKS */}

                    {tasks[columnId].map(
                      (task, index) => (

                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >

                          {(provided) => (

                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-blue-100 p-4 rounded mb-4 shadow cursor-pointer hover:bg-blue-200 transition"
                            >

                              <h3 className="font-semibold">
                                {task.title}
                              </h3>

                            </div>
                          )}

                        </Draggable>
                      )
                    )}

                    {provided.placeholder}

                  </div>
                )}

              </Droppable>
            )
          )}

        </div>

      </DragDropContext>

    </div>
  );
}

export default Kanban;