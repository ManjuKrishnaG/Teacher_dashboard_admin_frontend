import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { chapter_question_answer, chapter_question_answer_coordinator, deleteChapterQuestion, deleteChapterQuestionCoordinator } from "../../redux/slice/syllabusSlice.js";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import { FaEye } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import Pagination from "../../components/Pagination.jsx";


const Question_Answer_Coordinator = () => {
    const [ loading, setLoading ] = useState(false);
    const [selectedSyllabus, setSelectedSyllabus] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const dispatch = useDispatch();
    const [isToggled, setIsToggled] = useState(false);
    const [question_ans_list, set_question_ans_list] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPageCount, setTotalPageCount] = useState(1); 
    const [searchQuery, setSearchQuery] = useState("");
    const [deleteData, setDeletedata] = useState(null);

    const { questionListLoading, questions, questionListError } = useSelector((state) => state.syllabus)

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const navigate = useNavigate()



    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    useEffect(() => {
        dispatch(
            chapter_question_answer_coordinator({
                page: currentPage,
                limit: 10,
                search: searchQuery,
            })
        )
            .then((response) => {
                if (response.payload && response.payload.data) {
                    set_question_ans_list(response.payload.data);
                    if (response.payload.totalPages) {
                        setTotalPageCount(response.payload.totalPages);
                    }
                }
            })
            .catch((error) => console.error("Error fetching data:", error));
    }, [dispatch, currentPage, searchQuery]);



    const handleSearch = () => {
        setSearchQuery(searchQuery);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleDeleteClick = (data) => {
        setDeletedata(data._id);
    };


    console.log("Selected Syllabus ID for deletion:", selectedSyllabus);


const handleOpenDeleteModal = (item) => {
    setSelectedSyllabus(item);
    setShowDeleteModal(true);
};

const handleCloseDeleteModal = () => {
    setSelectedSyllabus(null);
    setShowDeleteModal(false)
}

const handleDeleteQuestion = async () => {
  if (!selectedSyllabus?._id) return;

  try {
    // Dispatch the slice thunk
   const response= await dispatch(deleteChapterQuestionCoordinator(selectedSyllabus._id)).unwrap();
   console.log("Delete response:", response);
   toastSuccess(response.message || "Question deleted successfully.");
    setCurrentPage(1);
    dispatch(
            chapter_question_answer_coordinator({
                page: 1,
                limit: 10,
                search: searchQuery,
            })
        )

    // Close the modal
    handleCloseDeleteModal();
  } catch (err) {
    // Show error toast
    toastError(err || "Failed to delete question.");
  }
};


    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Std_Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">Question & Answer</p>
                            <div className="text-center">
                                <Link
                                    to="/Q&a/add_q&a_coordinator"
                                    className="btn px-3 me-2 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}
                                >
                                    <i className="fa-solid fa-plus text-white"></i> Add Q&A
                                </Link>
                            </div>
                        </div>

                        <div className="card">
                            <div
                                className="card-header text-white d-flex justify-content-between align-items-center"
                                style={{ backgroundColor: "#170645" }}
                            >
                                <p className="mb-0">Question & Answer</p>
                                <div className="d-flex">
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value || "")}
                                        onKeyDown={handleKeyDown}
                                        type="text"
                                        className="form-control me-2"
                                        placeholder="Search"
                                    />
                                    {/* <button className="btn btn-light me-2" onClick={handleSearch}>
                                        <i className="fas fa-search"></i>
                                    </button> */}
                                    {/* <button className="btn btn-light">
                                        <i
                                            className="fa-solid fa-filter"
                                            style={{ color: "#170645" }}
                                        ></i>
                                    </button> */}
                                </div>
                            </div>
                            <div className="table-responsive">
                                <table className="table table-striped mb-0">
                                    <thead className="table-dark">
                                        <tr className="bg-light text-dark">
                                            <th className="p-2 text-dark small text-center">S.No</th>
                                            <th className="p-2 text-dark small text-center">
                                                Student Board
                                            </th>
                                            <th className="p-2 text-dark small text-center">
                                                Student Grade
                                            </th>
                                            <th className="p-2 text-dark small text-center">
                                                Subject
                                            </th>
                                            <th className="p-2 text-dark small text-center">
                                                Chapter
                                            </th>
                                            <th className="p-2 text-dark small text-center">
                                                No of Question
                                            </th>
                                            <th className="p-2 text-dark small text-center">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            questionListLoading ? (
                                                <tr>
                                                    <td colSpan="7" className="text-center">Loading...</td>
                                                </tr>
                                            ) : question_ans_list && question_ans_list.length > 0 ? (
                                                question_ans_list.map((item, index) => (
                                                    <tr key={index}>
                                                        <td className="text-center">{(currentPage - 1) * 10 + index + 1}</td>
                                                        <td className="p-2 text-dark small text-center">{item.board_name}</td>
                                                        <td className="p-2 text-dark small text-center">{item.grade_name}</td>
                                                        <td className="p-2 text-dark small text-center">{item.subject_name}</td>
                                                        <td className="p-2 text-dark small text-center">{item.chapterName}</td>
                                                        <td className="p-2 text-dark small text-center">{item.numberOfQuestions}</td>
                                                        <td className="text-center">

  {/* View Button */}
  <span 
    onClick={() => navigate("/q&a/view", { state: { questionId: item._id } })} 
    className="btn px-2 py-1 text-white rounded-2 me-2" 
    style={{ backgroundColor:"blue" }}
  >
    <FaEye style={{ fontSize:"13px" }} />
  </span>

  {/* Trash Button */}
 <span 
    className="btn px-2 py-1 text-white rounded-2"
    style={{ backgroundColor:"red" }}
    onClick={()=>handleOpenDeleteModal(item)}  
>
    <FaRegTrashAlt style={{ fontSize:"13px" }} />
</span>



</td>

                                                    </tr>
                                                ))
                                            ) : questionListError ? (
                                                <tr>
                                                    <td colSpan="7" className="text-center">No results</td>
                                                </tr>
                                            ) : (
                                                <tr>
                                                    <td colSpan="7" className="text-center">No data found</td>
                                                </tr>
                                            )
                                        }
                                    </tbody>

                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex justify-content-end align-items-center me-4 mt-4">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPageCount} // Use the correct state variable here
                    setCurrentPage={setCurrentPage}
                />
            </div>

            {/* Delete Modal */}
            {/* <div
                class="modal fade"
                id="deleteModal"
                tabindex="-1"
                aria-labelledby="deleteModalLabel"
                aria-hidden="true"
            >
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content"> */}
                        {/* <div class="modal-body">
                            <p className="fw-semibold mb-4">
                                Delete Chapter Question & ans Details
                            </p>
                            <p className="text-center">Are you sure you want to delete?</p>
                            <p className="text-center"> {deleteData?.student_name}</p>
                            <div className="w-100 d-flex justify-content-center">
                                <div
                                    class="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                                    role="alert"
                                >
                                    <p className="text-center text-muted mb-0 small">
                                        <i
                                            class="fas fa-exclamation-triangle text-danger"
                                            style={{ backgroundColor: "transparent" }}
                                        ></i>{" "}
                                        You cannot recover the data after deleting.
                                    </p>
                                </div>
                            </div>
                        </div> */}
                        {/* <div class="modal-footer d-flex justify-content-center">
              <button
                onClick={() => chapter_question_ans_delete(deleteData)}
                type="button"
                class="btn btn-custom"
              >
                Delete
              </button>
              <button
                type="button"
                class="btn border border-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div> */}
                    {/* </div> */}

                    {/* <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Save changes</button>
                        </div> */}
                {/* </div> */}
            {/* </div> */}

          {showDeleteModal && (
  <>
    {/* Backdrop */}
    <div
      className="modal-backdrop fade show"
      style={{ zIndex: 1040 }}
    ></div>

    {/* Modal */}
    <div
      className={`modal fade ${showDeleteModal ? "show" : ""}`}
      id="deleteModal"
      tabIndex="-1"
      aria-labelledby="deleteModalLabel"
      aria-hidden={!showDeleteModal}
      style={{ display: showDeleteModal ? "block" : "none", zIndex: 1050 }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <p className="fw-semibold mb-4">Delete Chapter Question & Answer Details</p>
            <p className="text-center">
              Are you sure you want to delete?<br />
              <strong>{selectedSyllabus?.question}</strong>
            </p>
            <div className="w-100 d-flex justify-content-center">
              <div
                className="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                role="alert"
              >
                <p className="text-center text-muted mb-0 small">
                  <i className="fas fa-exclamation-triangle text-danger"></i>{" "}
                  You cannot recover the data after deleting.
                </p>
              </div>
            </div>
          </div>
          <div className="modal-footer d-flex justify-content-center">
            <button
              className="btn btn-danger"
              onClick={() => {
                handleDeleteQuestion(selectedSyllabus);
                // handleCloseDeleteModal();
              }}
            >
              Delete
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCloseDeleteModal}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
)}



            <style>
                {`
        .checkbox {
            display: flex;
            align-items: center;
        }
 
        .checkbox input[type=checkbox] {
            display: none;
        }
 
        /* Default background color */
        .checkbox-container {
            position: relative;
            width: 50px;
            height: 25px;
            border-radius: 12.5px;
            background-color: #ccc;
            transition: background-color 0.3s ease-in-out;
            box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);
            cursor: pointer;
        }
 
        /* When checked, change background color */
        .checkbox input[type=checkbox]:checked + .checkbox-container {
            background-color: #170645;
        }
 
        /* Toggle Button */
        .mark {
            position: absolute;
            left: 3px;
            top: 3.5px;
            height: 18px;
            width: 18px;
            border-radius: 50%;
            background-color: white;
            transition: all 0.3s ease-in-out;
            box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
        }
 
        /* Move toggle button to the right when checked */
        .checkbox input[type=checkbox]:checked + .checkbox-container .mark {
            left: 27px;
        }`}
            </style>
        </div>
    );
};

export default Question_Answer_Coordinator;
