import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.css";
import "./App.css"; // Import the custom CSS file
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import FormControl from "react-bootstrap/FormControl";
import ListGroup from "react-bootstrap/ListGroup";
import FormCheck from "react-bootstrap/FormCheck";
import Form from "react-bootstrap/Form";

class App extends Component {
    constructor(props) {
        super(props);

        // Setting up state
        this.state = {
            userInput: "",
            dueDate: "", // Adding state to track due date
            list: [],
        };
    }

    // Load tasks from local storage when the component mounts
    componentDidMount() {
        const savedList = JSON.parse(localStorage.getItem("todoList"));
        if (savedList) {
            this.setState({ list: savedList });
        }
    }

    // Save tasks to local storage when the state updates
    componentDidUpdate(_, prevState) {
        if (prevState.list !== this.state.list) {
            localStorage.setItem("todoList", JSON.stringify(this.state.list));
        }
    }

    // Set a user input value
    updateInput(value) {
        this.setState({
            userInput: value,
        });
    }

    // Set the due date
    updateDueDate(value) {
        this.setState({
            dueDate: value,
        });
    }

    // Add item if user input is not empty
    addItem() {
        if (this.state.userInput.trim() === "") {
            alert("Please enter a task!"); // Basic error handling
            return;
        }

        const userInput = {
            id: Math.random(),
            value: this.state.userInput,
            dueDate: this.state.dueDate, // Include the due date
            checked: false,
        };

        // Update list
        const list = [...this.state.list];
        list.push(userInput);

        // Reset state
        this.setState({
            list,
            userInput: "",
            dueDate: "", // Reset the due date after adding
        });
    }

    // Function to delete item from list using id
    deleteItem(key) {
        const list = [...this.state.list];
        const updateList = list.filter((item) => item.id !== key);

        // Update list in state
        this.setState({
            list: updateList,
        });
    }

    // Function to edit item
    editItem = (index) => {
        const todos = [...this.state.list];
        const editedTodo = prompt("Edit the todo:", todos[index].value);
        if (editedTodo !== null && editedTodo.trim() !== "") {
            let updatedTodos = [...todos];
            updatedTodos[index].value = editedTodo;
            this.setState({
                list: updatedTodos,
            });
        }
    };

    // Function to toggle checkbox
    toggleCheck = (id) => {
        const list = [...this.state.list];
        const updatedList = list.map((item) => {
            if (item.id === id) {
                return { ...item, checked: !item.checked };
            }
            return item;
        });
        this.setState({
            list: updatedList,
        });
    };

    render() {
        const incompleteTasks = this.state.list.filter((item) => !item.checked);
        const completedTasks = this.state.list.filter((item) => item.checked);

        return (
            <Container className="container">
                <Row className="title">TODO LIST</Row>

                <hr />
                <Row>
                    <Col md={{ span: 6, offset: 3 }}>
                        <InputGroup className="input-group">
                            <FormControl
                                placeholder="Add item . . ."
                                size="lg"
                                value={this.state.userInput}
                                onChange={(item) =>
                                    this.updateInput(item.target.value)
                                }
                                aria-label="add something"
                                aria-describedby="basic-addon2"
                            />
                            <Form.Control
                                type="date"
                                className="date-input"
                                value={this.state.dueDate}
                                onChange={(e) =>
                                    this.updateDueDate(e.target.value)
                                }
                                aria-label="due date"
                            />
                            <Button
                                variant="dark"
                                className="add-button"
                                onClick={() => this.addItem()}
                            >
                                ADD
                            </Button>
                        </InputGroup>
                    </Col>
                </Row>

                <Row className="task-columns">
                    {/* Incomplete Tasks */}
                    <Col md={6}>
                        <div className="task-column incomplete-column">
                            <h4>Incomplete Tasks</h4>
                            <ListGroup>
                                {incompleteTasks.map((item) => (
                                    <ListGroup.Item
                                        key={item.id}
                                        className="list-group-item incomplete-task"
                                    >
                                        <FormCheck
                                            type="checkbox"
                                            checked={item.checked}
                                            onChange={() =>
                                                this.toggleCheck(item.id)
                                            }
                                        />
                                        <span>{item.value}</span>
                                        {item.dueDate && (
                                            <small className="due-date">
                                                {" "}
                                                (Due: {item.dueDate})
                                            </small>
                                        )}
                                        <span>
                                            <Button
                                                variant="light"
                                                className="list-btn"
                                                onClick={() =>
                                                    this.deleteItem(item.id)
                                                }
                                            >
                                                Delete
                                            </Button>
                                            <Button
                                                variant="light"
                                                className="list-btn"
                                                onClick={() =>
                                                    this.editItem(
                                                        this.state.list.findIndex(
                                                            (i) =>
                                                                i.id ===
                                                                item.id
                                                        )
                                                    )
                                                }
                                            >
                                                Edit
                                            </Button>
                                        </span>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </div>
                    </Col>

                    {/* Completed Tasks */}
                    <Col md={6}>
                        <div className="task-column completed-column">
                            <h4>
                                Completed Tasks
                            </h4>
                            <ListGroup>
                                {completedTasks.map((item) => (
                                    <ListGroup.Item
                                        key={item.id}
                                        className="list-group-item completed-task"
                                    >
                                        <FormCheck
                                            type="checkbox"
                                            checked={item.checked}
                                            onChange={() =>
                                                this.toggleCheck(item.id)
                                            }
                                        />
                                        <span>{item.value}</span>
                                        {item.dueDate && (
                                            <small className="due-date">
                                                {" "}
                                                (Due: {item.dueDate})
                                            </small>
                                        )}
                                        <span>
                                            <Button
                                                variant="light"
                                                className="list-btn"
                                                onClick={() =>
                                                    this.deleteItem(item.id)
                                                }
                                            >
                                                Delete
                                            </Button>
                                            <Button
                                                variant="light"
                                                className="list-btn"
                                                onClick={() =>
                                                    this.editItem(
                                                        this.state.list.findIndex(
                                                            (i) =>
                                                                i.id ===
                                                                item.id
                                                        )
                                                    )
                                                }
                                            >
                                                Edit
                                            </Button>
                                        </span>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </div>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default App;
