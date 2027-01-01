"use client";

import { User, Work } from "@/lib/interfaces";
import {
    Button,
    Calendar,
    Form,
    Input,
    Label,
    Modal,
    TextField,
    TimeField,
    ListBox,
    Select,
    Table,
    TimeValue,
    DateValue,
} from "@heroui/react";
import { parseDate } from "@internationalized/date";
import { useEffect, useState } from "react";

export default function Home() {
    const [login, setLogin] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [studentNumber, setStudentNumber] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmError, setPasswordConfirmError] = useState("");
    const [passwordConfirm, setPasswordConfirm] = useState("");

    const [user, SetUser] = useState<User>({
        firstName: "",
        lastName: "",
        studentNumber: "",
        email: "",
        password: "",
        level: 1,
        work: [],
    });

    const today = new Date();
    const todaysDate =
        today.getFullYear().toString() +
        "-" +
        ((today.getMonth() + 1).toString().length > 1
            ? today.getMonth().toString() + 1
            : "0" + (today.getMonth() + 1).toString()) +
        "-" +
        (today.getDate().toString().length > 1 ? today.getDate().toString() : "0" + today.getDate().toString());
    const [work, setWork] = useState<Work>({ date: todaysDate, endTime: "", startTime: "", sport: "" });

    const sports = ["Basketball", "Hockey", "Netball", "Rugby"];
    const [table, setTable] = useState<string[]>([]);

    useEffect(() => {
        fetch(process.env.NEXT_PUBLIC_API_URL + "/user", { method: "POST" })
            .then((res) => res.json())
            .then((data) => {
                if (data.status == "success" && data.data) {
                    SetUser(data.data);
                    setLoggedIn(true);

                    const tempTable: string[] = [];
                    data.data.work.forEach((work: Work) => {
                        console.log();
                        if (!tempTable.includes(work.sport)) {
                            tempTable.push(work.sport);
                        }
                    });
                    setTable(tempTable);
                }
            });
    }, []);

    console.log(user);
    console.log(work);

    return (
        <div className="max-w-[750px] mx-auto p-[25px_10px]">
            {loggedIn ? (
                <>
                    <h1 className="text-[50px] font-[700] text-center leading-[50px]">
                        Welcome{" "}
                        <span className="text-[var(--accent2)]">
                            {user.firstName} {user.lastName}
                        </span>
                    </h1>
                    <h2 className="text-[25px] font-[700] text-center leading-[35px]">
                        Maties <span className="text-[var(--accent2)]">First Aid</span>
                    </h2>
                    {/* Log Hours */}
                    <Modal>
                        <Button className="w-[100%] max-w-[350px] mx-auto my-[20px] block text-[18px]">
                            Log Hours
                        </Button>
                        <Modal.Backdrop>
                            <Modal.Container placement="center">
                                <Modal.Dialog className="bg-[var(--background)]">
                                    <Modal.CloseTrigger />
                                    <Modal.Header>
                                        <Modal.Heading className="text-[20px]">Log Hours</Modal.Heading>
                                    </Modal.Header>
                                    <Modal.Body className="w-[256px] mx-auto">
                                        <Form action={""} className="flex flex-col items-center">
                                            <Calendar
                                                aria-label="Event today"
                                                value={parseDate(work.date)}
                                                onChange={(today: DateValue) => {
                                                    setWork({
                                                        ...work,
                                                        date:
                                                            today.year.toString() +
                                                            "-" +
                                                            (today.month.toString().length > 1
                                                                ? today.month.toString()
                                                                : "0" + today.month.toString()) +
                                                            "-" +
                                                            (today.day.toString().length > 1
                                                                ? today.day.toString()
                                                                : "0" + today.day.toString()),
                                                    });
                                                }}>
                                                <Calendar.Header>
                                                    <Calendar.Heading />
                                                    <Calendar.NavButton slot="previous" />
                                                    <Calendar.NavButton slot="next" />
                                                </Calendar.Header>
                                                <Calendar.Grid>
                                                    <Calendar.GridHeader>
                                                        {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                                                    </Calendar.GridHeader>
                                                    <Calendar.GridBody>
                                                        {(date) => <Calendar.Cell date={date} />}
                                                    </Calendar.GridBody>
                                                </Calendar.Grid>
                                            </Calendar>
                                            <Button
                                                className="w-[100%]"
                                                onClick={() => setWork({ ...work, date: todaysDate })}>
                                                Today
                                            </Button>
                                            <TimeField
                                                isRequired
                                                className="w-[100%] my-[15px_5px]"
                                                name="startTime"
                                                aria-label="Start Time"
                                                hourCycle={24}
                                                onChange={(value: TimeValue | null) =>
                                                    setWork({
                                                        ...work,
                                                        startTime:
                                                            (value!.hour.toString().length > 1
                                                                ? value!.hour.toString()
                                                                : "0" + value!.hour.toString()) +
                                                            ":" +
                                                            (value!.minute.toString().length > 1
                                                                ? value!.minute.toString()
                                                                : "0" + value!.minute.toString()),
                                                    })
                                                }>
                                                <Label>Start Time</Label>
                                                <TimeField.Group>
                                                    <TimeField.Input>
                                                        {(segment) => <TimeField.Segment segment={segment} />}
                                                    </TimeField.Input>
                                                </TimeField.Group>
                                            </TimeField>
                                            <TimeField
                                                isRequired
                                                className="w-[100%] my-[5px_15px]"
                                                name="endTime"
                                                aria-label="End Time"
                                                hourCycle={24}
                                                onChange={(value: TimeValue | null) =>
                                                    setWork({
                                                        ...work,
                                                        endTime:
                                                            (value!.hour.toString().length > 1
                                                                ? value!.hour.toString()
                                                                : "0" + value!.hour.toString()) +
                                                            ":" +
                                                            (value!.minute.toString().length > 1
                                                                ? value!.minute.toString()
                                                                : "0" + value!.minute.toString()),
                                                    })
                                                }>
                                                <Label>End Time</Label>
                                                <TimeField.Group>
                                                    <TimeField.Input>
                                                        {(segment) => <TimeField.Segment segment={segment} />}
                                                    </TimeField.Input>
                                                </TimeField.Group>
                                            </TimeField>
                                            <Select
                                                isRequired
                                                className="w-[100%] my-[5px]"
                                                onChange={(value) => setWork({ ...work, sport: value!.toString() })}>
                                                <Label>Sport</Label>
                                                <Select.Trigger>
                                                    <Select.Value />
                                                    <Select.Indicator />
                                                </Select.Trigger>
                                                <Select.Popover>
                                                    <ListBox>
                                                        {sports.map((sport: string) => (
                                                            <ListBox.Item
                                                                className=""
                                                                id={sport}
                                                                key={sport}
                                                                textValue={sport}>
                                                                {sport}
                                                            </ListBox.Item>
                                                        ))}
                                                    </ListBox>
                                                </Select.Popover>
                                            </Select>
                                            <Button
                                                type="submit"
                                                className="w-[100%] mt-[15px]"
                                                onClick={(e) => {
                                                    e.preventDefault();

                                                    fetch(process.env.NEXT_PUBLIC_API_URL + "/loghours", {
                                                        method: "PUT",
                                                        body: JSON.stringify({ data: work }),
                                                    })
                                                        .then((res) => res.json())
                                                        .then((data) => {
                                                            if (data.status === "success") {
                                                                window.location.reload();
                                                            }
                                                        });
                                                }}>
                                                Submit Hours
                                            </Button>
                                        </Form>
                                    </Modal.Body>
                                </Modal.Dialog>
                            </Modal.Container>
                        </Modal.Backdrop>
                    </Modal>

                    {/* Tables */}
                    {table.map((sport: string) => (
                        <div key={sport}>
                            <h3>{sport}</h3>
                            <Table className="my-[15px] bg-[var(--accent)]">
                                <Table.ScrollContainer>
                                    <Table.Content aria-label="Sport Table">
                                        <Table.Header>
                                            <Table.Column isRowHeader>Date</Table.Column>
                                            <Table.Column>Start Time</Table.Column>
                                            <Table.Column>End Time</Table.Column>
                                        </Table.Header>
                                        <Table.Body>
                                            {user.work.map((work: Work) => {
                                                if (work.sport == sport)
                                                    return (
                                                        <Table.Row key={work.date}>
                                                            <Table.Cell>{work.date}</Table.Cell>
                                                            <Table.Cell>{work.startTime}</Table.Cell>
                                                            <Table.Cell>{work.endTime}</Table.Cell>
                                                        </Table.Row>
                                                    );
                                            })}
                                        </Table.Body>
                                    </Table.Content>
                                </Table.ScrollContainer>
                            </Table>
                        </div>
                    ))}

                    {/* Logout Button */}
                    <Button
                        className="w-[80px] block"
                        onClick={() =>
                            fetch(process.env.NEXT_PUBLIC_API_URL + "/logout", { method: "POST" })
                                .then((res) => res.json())
                                .then((data) => {
                                    if (data.status === "success") {
                                        setLoggedIn(false);
                                        window.location.reload();
                                    }
                                })
                        }>
                        Logout
                    </Button>
                </>
            ) : (
                //Login/Sign Up
                <Modal>
                    <Button>Login/Sign Up</Button>
                    <Modal.Backdrop>
                        <Modal.Container placement="center">
                            <Modal.Dialog className="bg-[#18181b]">
                                <Modal.CloseTrigger />
                                <Modal.Header>
                                    <Modal.Heading className="text-[20px]">
                                        {login == true ? "Login" : "Sign Up"}
                                    </Modal.Heading>
                                </Modal.Header>
                                <Modal.Body>
                                    {login == true ? (
                                        <Form action={""}>
                                            <div className="flex flex-col gap-[5px]">
                                                <TextField isRequired name="studentNumber" type="text">
                                                    <Label>Student Number</Label>
                                                    <Input
                                                        placeholder="Enter your student number"
                                                        onChange={(event) => {
                                                            SetUser({
                                                                ...user,
                                                                studentNumber: event.currentTarget.value,
                                                            });
                                                            if (event.currentTarget.value) {
                                                                setStudentNumber("");
                                                            } else {
                                                                setStudentNumber("Please enter your student number");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{studentNumber}</p>
                                                </TextField>
                                                <TextField isRequired name="password" type="password">
                                                    <Label>Password</Label>
                                                    <Input
                                                        placeholder="Enter your password"
                                                        onChange={(event) => {
                                                            SetUser({ ...user, password: event.currentTarget.value });
                                                            if (event.currentTarget.value) {
                                                                setPassword("");
                                                            } else {
                                                                setPassword("Please enter your password");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{password}</p>
                                                </TextField>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-[100%] mt-[15px]"
                                                onClick={(e) => {
                                                    e.preventDefault();

                                                    let submit = true;
                                                    if (!user.studentNumber) {
                                                        setStudentNumber("Please enter your student number");
                                                        submit = false;
                                                    }
                                                    if (!user.password) {
                                                        setPassword("Please enter your password");
                                                        submit = false;
                                                    }

                                                    if (submit) {
                                                        fetch(process.env.NEXT_PUBLIC_API_URL + "/login", {
                                                            method: "POST",
                                                            body: JSON.stringify(user),
                                                        })
                                                            .then((res) => res.json())
                                                            .then((data) => {
                                                                if (data.status === "success") {
                                                                    window.location.reload();
                                                                } else {
                                                                    if (data.message == "Password is incorrect")
                                                                        setPassword(data.message);
                                                                    else setStudentNumber(data.message);
                                                                }
                                                            });
                                                    }
                                                }}>
                                                Login
                                            </Button>
                                        </Form>
                                    ) : (
                                        <Form action={""}>
                                            <div className="flex flex-col gap-[5px]">
                                                <TextField isRequired name="firstName" type="text">
                                                    <Label>First Name</Label>
                                                    <Input
                                                        placeholder="Enter your first name"
                                                        onChange={(event) => {
                                                            SetUser({ ...user, firstName: event.currentTarget.value });
                                                            if (event.currentTarget.value) {
                                                                setFirstName("");
                                                            } else {
                                                                setFirstName("Please enter your first name");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{firstName}</p>
                                                </TextField>
                                                <TextField isRequired name="lastName" type="text">
                                                    <Label>Last Name</Label>
                                                    <Input
                                                        placeholder="Enter your last name"
                                                        onChange={(event) => {
                                                            SetUser({ ...user, lastName: event.currentTarget.value });
                                                            if (event.currentTarget.value) {
                                                                setLastName("");
                                                            } else {
                                                                setLastName("Please enter your last name");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{lastName}</p>
                                                </TextField>
                                            </div>
                                            <div className="flex flex-col gap-[5px] my-[15px]">
                                                <TextField isRequired name="email" type="text">
                                                    <Label>Student Email</Label>
                                                    <Input
                                                        placeholder="Enter your student email"
                                                        onChange={(event) => {
                                                            SetUser({ ...user, email: event.currentTarget.value });
                                                            if (event.currentTarget.value) {
                                                                setEmail("");
                                                            } else {
                                                                setEmail("Please enter your email");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{email}</p>
                                                </TextField>
                                                <TextField isRequired name="studentNumber" type="text">
                                                    <Label>Student Number</Label>
                                                    <Input
                                                        placeholder="Enter your student number"
                                                        onChange={(event) => {
                                                            SetUser({
                                                                ...user,
                                                                studentNumber: event.currentTarget.value,
                                                            });
                                                            if (event.currentTarget.value) {
                                                                setStudentNumber("");
                                                            } else {
                                                                setStudentNumber("Please enter your student number");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{studentNumber}</p>
                                                </TextField>
                                            </div>
                                            <div className="flex flex-col gap-[5px]">
                                                <TextField isRequired name="password" type="password">
                                                    <Label>Password</Label>
                                                    <Input
                                                        placeholder="Enter your password"
                                                        onChange={(event) => {
                                                            SetUser({ ...user, password: event.currentTarget.value });
                                                            if (event.currentTarget.value) {
                                                                setPassword("");
                                                            } else {
                                                                setPassword("Please enter your password");
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{password}</p>
                                                </TextField>
                                                <TextField isRequired name="passwordConfirm" type="password">
                                                    <Label>Confirm Password</Label>
                                                    <Input
                                                        placeholder="Re-enter your password"
                                                        onChange={(event) => {
                                                            if (event.currentTarget.value) {
                                                                if (event.currentTarget.value == user.password) {
                                                                    setPasswordConfirm(event.currentTarget.value);
                                                                    setPasswordConfirmError("");
                                                                } else {
                                                                    setPasswordConfirmError(
                                                                        "Your passwords must match",
                                                                    );
                                                                }
                                                            } else {
                                                                setPasswordConfirmError(
                                                                    "Please re-enter your password",
                                                                );
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[red]">{passwordConfirmError}</p>
                                                </TextField>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-[100%] mt-[15px]"
                                                variant="primary"
                                                onClick={(e) => {
                                                    e.preventDefault();

                                                    let submit = true;
                                                    if (!user.firstName) {
                                                        setFirstName("Please enter your first name");
                                                        submit = false;
                                                    }
                                                    if (!user.lastName) {
                                                        setLastName("Please enter your last name");
                                                        submit = false;
                                                    }
                                                    if (!user.email) {
                                                        setEmail("Please enter your email");
                                                        submit = false;
                                                    }
                                                    if (!user.studentNumber) {
                                                        setStudentNumber("Please enter your student number");
                                                        submit = false;
                                                    }
                                                    if (!user.password) {
                                                        setPassword("Please enter your password");
                                                        submit = false;
                                                    }
                                                    if (!passwordConfirm) {
                                                        setPasswordConfirmError("Please re-enter your password");
                                                        submit = false;
                                                    }

                                                    if (user.password !== passwordConfirm) {
                                                        setPasswordConfirmError("Your passwords must match");
                                                        submit = false;
                                                    }

                                                    if (submit) {
                                                        fetch(process.env.NEXT_PUBLIC_API_URL + "/signup", {
                                                            method: "POST",
                                                            body: JSON.stringify({
                                                                firstName: user.firstName,
                                                                lastName: user.lastName,
                                                                studentNumber: user.studentNumber,
                                                                email: user.email,
                                                                password: user.password,
                                                            }),
                                                        })
                                                            .then((res) => res.json())
                                                            .then((data) => {
                                                                if (data.status === "success") {
                                                                    console.log(true);

                                                                    window.location.reload();
                                                                }
                                                            });
                                                    }
                                                }}>
                                                Sign Up
                                            </Button>
                                        </Form>
                                    )}
                                </Modal.Body>
                                <Modal.Footer>
                                    {login == true ? (
                                        <p>
                                            Don{"'"}t have an account?{"    "}
                                            <span
                                                className="text-[#2a74c5] hover:underline cursor-pointer"
                                                onClick={() => setLogin(false)}>
                                                Sign Up
                                            </span>
                                        </p>
                                    ) : (
                                        <p>
                                            Already have an account?{"    "}
                                            <span
                                                className="text-[#2a74c5] hover:underline cursor-pointer"
                                                onClick={() => setLogin(true)}>
                                                Login
                                            </span>
                                        </p>
                                    )}
                                </Modal.Footer>
                            </Modal.Dialog>
                        </Modal.Container>
                    </Modal.Backdrop>
                </Modal>
            )}
        </div>
    );
}
